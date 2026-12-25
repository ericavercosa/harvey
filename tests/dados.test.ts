import 'fake-indexeddb/auto'
import { describe, expect, it, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { HarveyStore } from '../src/data/store.ts'
import { openHarvey } from '../src/data/db.ts'
import { parseBackup } from '../src/domain/backup.ts'
import { packageSchema } from '../src/domain/schema.ts'

vi.spyOn(console, 'warn').mockImplementation(() => {}); vi.spyOn(console, 'error').mockImplementation(() => {})
const file = (p: string) => JSON.parse(readFileSync(`public/${p}`, 'utf8'))
const pack = () => packageSchema.parse(file('content/2026-12-25-inicial.json'))
// Total exato de artigos diferentes em todos os pacotes publicados; cresce a cada semana.
const total = new Set((file('content/index.json').packages as { file: string }[]).flatMap((p) => packageSchema.parse(file(`content/${p.file}`)).articles.map((a) => a.id))).size
let n = 0; let offline = false; let now = new Date(2026, 11, 25, 10)
const net = (async (u: string) => { if (offline) throw new TypeError('rede'); return { ok: true, json: async () => file(String(u)) } }) as unknown as typeof fetch
const make = (name = `t${n++}`, f = net) => new HarveyStore('', () => now, name, f)
const ready = async (name?: string) => { const s = make(name); await s.init(); await s.sync(true); return s }

describe('armazenamento e sincronização', () => {
  it('carrega, persiste e reabre sem internet', async () => {
    const s = await ready('persist'); expect(Object.keys(s.state.articles)).toHaveLength(total); await s.complete('plano-real', 'full'); await s.rate('plano-real--1', 'good')
    offline = true; const t = make('persist'); await t.init(); await t.sync(true); offline = false
    expect(t.state.sync.status).toBe('error'); expect(t.state.sync.lastSuccessAt).toBeTruthy(); expect(t.reading('plano-real').status).toBe('completed'); expect(t.state.cardStates['plano-real--1'].dueDay).toBe('2026-12-28'); expect(t.state.reviewEvents).toHaveLength(1); expect((await t.body('terroir')).sections.length).toBeGreaterThan(0)
  })
  it('conclui uma única vez e cria os cartões uma única vez', async () => {
    const s = await ready(); await s.complete('terroir', 'summary'); const first = s.reading('terroir').readAt; now = new Date(2026, 11, 26, 10); await s.complete('terroir', 'full'); now = new Date(2026, 11, 25, 10)
    expect(s.reading('terroir')).toMatchObject({ readAt: first, depth: 'full' }); expect(Object.keys(s.state.cardStates)).toHaveLength(2); await s.undoComplete('terroir'); expect(Object.keys(s.state.cardStates)).toHaveLength(0)
  })
  it('abrir não conta como concluir', async () => { const s = await ready(); s.open('terroir'); expect(s.reading('terroir').status).toBe('reading'); expect(Object.keys(s.state.cardStates)).toHaveLength(0) })
  it('sem cópia local, fica indisponível offline e volta ao baixar', async () => {
    const s = await ready(); await s.removeDownload('terroir'); expect(s.state.articles.terroir).toBeTruthy(); offline = true; await expect(s.body('terroir')).rejects.toThrow(); offline = false; await s.download('terroir'); offline = true; expect((await s.body('terroir')).articleId).toBe('terroir'); offline = false
  })
  it('excluir coleção preserva os artigos', async () => { const s = await ready(); const id = await s.createCollection('Viagem', ['terroir']); await s.toggleInCollection(id, 'plano-real'); expect(s.state.collections[id].articleIds).toEqual(['terroir', 'plano-real']); await s.deleteCollection(id); expect(s.state.collections).toEqual({}); expect(s.state.articles.terroir).toBeTruthy() })
  it('correção material mantém o progresso e pede nova conferência do cartão', async () => {
    const s = await ready(); await s.complete('terroir', 'full'); await s.rate('terroir--1', 'easy'); const p = pack(); const a = p.articles.find((x) => x.id === 'terroir')!
    a.version = 2; a.corrections = [{ date: '2026-12-30', reason: 'Teste', material: true }]; await s.importPackage({ ...p, packageId: 'p2', articles: [a] }, 'p2.json')
    expect(s.reading('terroir').status).toBe('completed'); expect(s.state.cardStates['terroir--1']).toMatchObject({ needsCheck: true, dueDay: '2026-12-25', intervalDays: 5 }); expect(s.state.reviewEvents).toHaveLength(1)
    await s.importPackage(pack(), 'antigo.json'); expect(s.state.articles.terroir.version).toBe(2)
  })
  it('conteúdo guardado por uma versão antiga do app é relido, sem perder progresso', async () => {
    const s = await ready('antigo'); await s.complete('muro-de-berlim', 'full'); const d = await openHarvey('antigo'); const old = (await d.get('articles', 'muro-de-berlim'))!; delete old.image
    await d.put('articles', old); await d.put('kv', { '2026-12-25-inicial': pack().generatedAt }, 'imported'); d.close()
    const t = make('antigo'); await t.init(); expect(t.state.articles['muro-de-berlim'].image).toBeUndefined(); await t.sync(true)
    expect(t.state.articles['muro-de-berlim'].image?.file).toBe('muro-de-berlim.webp'); expect(t.reading('muro-de-berlim').status).toBe('completed'); expect(Object.keys(t.state.cardStates)).toHaveLength(2); expect(t.state.sync.newArticles).toBe(0)
  })
  it('pacote inválido não altera nada', async () => { const s = make(undefined, (async () => ({ ok: true, json: async () => ({ lixo: 1 }) })) as unknown as typeof fetch); await s.init(); await s.sync(true); expect(s.state.sync.status).toBe('error'); expect(s.state.articles).toEqual({}) })
  it('chamadas automáticas são limitadas', async () => { const f = vi.fn(net); const s = make(undefined, f as unknown as typeof fetch); await s.init(); await s.sync(); const c = f.mock.calls.length; await s.sync(); expect(f.mock.calls.length).toBe(c) })
  it('armazenamento indisponível avisa e continua funcionando', async () => { const real = globalThis.indexedDB; Object.defineProperty(globalThis, 'indexedDB', { value: { open() { throw new Error('bloqueado') } }, configurable: true, writable: true }); const s = make(); await s.init(); expect(s.state).toMatchObject({ ready: true, storageOk: false }); await s.sync(true); expect(Object.keys(s.state.articles)).toHaveLength(total); Object.defineProperty(globalThis, 'indexedDB', { value: real, configurable: true, writable: true }) })
})
describe('backup', () => {
  it('recupera progresso, coleções, cartões e histórico em outro aparelho', async () => {
    const a = await ready(); await a.complete('terroir', 'full'); await a.rate('terroir--1', 'good'); await a.createCollection('Vinhos', ['terroir']); await a.addRequest('Fotossíntese'); await a.setPrefs({ theme: 'dark' })
    const r = parseBackup(JSON.stringify(await a.exportBackup())); if (!r.ok) throw new Error(r.error)
    const b = make(); await b.init(); await b.importBackup(r.backup); expect(b.reading('terroir').status).toBe('completed'); expect(b.state.reviewEvents).toHaveLength(1); expect(Object.values(b.state.collections)[0].title).toBe('Vinhos'); expect(b.state.prefs.theme).toBe('dark'); expect(Object.keys(b.state.requests)).toHaveLength(1); expect((await b.body('terroir')).articleId).toBe('terroir')
    await b.importBackup(r.backup); expect(b.state.reviewEvents).toHaveLength(1); expect(Object.keys(b.state.collections)).toHaveLength(1)
  })
  it('em conflito, fica o estudo mais recente', async () => {
    const a = await ready(); await a.complete('terroir', 'full'); await a.rate('terroir--1', 'good'); const old = await a.exportBackup(); now = new Date(2026, 11, 28, 10); await a.rate('terroir--1', 'good'); await a.importBackup(old); now = new Date(2026, 11, 25, 10)
    expect(a.state.cardStates['terroir--1'].intervalDays).toBe(6); expect(a.state.reviewEvents).toHaveLength(2)
  })
  it('recusa arquivos inválidos', async () => {
    expect(parseBackup('{')).toMatchObject({ ok: false }); expect(parseBackup('{"app":"outro"}')).toMatchObject({ ok: false, error: 'Este arquivo não é um backup do Harvey.' }); const s = await ready(); const b = JSON.parse(JSON.stringify(await s.exportBackup())); b.data.articles[0].sources[0].url = 'javascript:alert(1)'; expect(parseBackup(JSON.stringify(b)).ok).toBe(false)
  })
  it('apagar tudo limpa o aparelho', async () => { const s = await ready('apagar'); await s.complete('terroir', 'full'); await s.wipe(); const t = make('apagar'); await t.init(); expect(t.state.articles).toEqual({}); expect(t.state.readings).toEqual({}) })
})
