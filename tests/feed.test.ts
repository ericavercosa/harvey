import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { formatPct, parseIbov, parseMonthly, parsePtax, ptaxUrl } from '../src/domain/market.ts'
import { buildPulse, slideArticle } from '../src/domain/pulse.ts'
import { packageSchema, radarSchema } from '../src/domain/schema.ts'
import { HarveyStore } from '../src/data/store.ts'

const row = (t: string, v: number, b = 'Intermediário') => ({ cotacaoVenda: v, dataHoraCotacao: t, tipoBoletim: b })
const incc = [['12', '2025', .21], ['01', '2026', .63], ['02', '2026', .34], ['03', '2026', .36], ['04', '2026', 1.04], ['05', '2026', .77], ['06', '2026', .85], ['07', '2026', .62], ['08', '2026', .85], ['09', '2026', .25], ['10', '2026', .35], ['11', '2026', .3]].map(([m, y, v]) => ({ data: `01/${m}/${y}`, valor: String(v) }))
const ibov = { TradgFlr: { date: '2026-12-23', scty: { lstQtn: [{ closPric: 1, dtTm: '10:01:01', prcFlcn: 0 }, { closPric: 166987.43, dtTm: '18:17:00', prcFlcn: 0.628 }] } } }
describe('painel econômico', () => {
  it('câmbio usa o último boletim e compara com o fechamento do dia anterior', () => {
    const q = parsePtax({ value: [row('2026-12-23 13:09:22.1', 5.6568, 'Fechamento'), row('2026-12-24 11:08:38.1', 5.6779, 'Fechamento'), row('2026-12-24 10:07:40.1', 5.6791, 'Abertura')] })
    expect(q).toMatchObject({ value: 5.6779, at: '2026-12-24T11:08' }); expect(q.change).toBeCloseTo(0.373, 2)
    expect(ptaxUrl('EUR', new Date(2027, 0, 3))).toContain("@i='12-22-2026'&@f='01-03-2027'")
  })
  it('INCC-M de novembro de 2026 acumula 6,77%, como divulgou a FGV', () => { const i = parseMonthly(incc); expect(i).toMatchObject({ month: .3, ref: '2026-11' }); expect(formatPct(i.year)).toBe('6,77%') })
  it('mês faltando não vira número errado', () => { expect(() => parseMonthly(incc.filter((_, i) => i !== 5))).toThrow(); expect(() => parseMonthly([{ data: '01/11/2025', valor: '1' }, ...incc.filter((_, i) => i !== 5)])).toThrow() })
  it('Ibovespa traz a data do pregão', () => expect(parseIbov(ibov)).toEqual({ value: 166987.43, change: 0.628, at: '2026-12-23T18:17' }))
  it('sinais em português', () => { expect(formatPct(-1.234, true)).toBe('−1,23%'); expect(formatPct(.5, true)).toBe('+0,50%'); expect(formatPct(-.001, true)).toBe('0,00%') })
  it('uma fonte fora do ar não derruba as outras nem apaga o último valor', async () => {
    let down = ''; const get = (async (u: string) => { if (!u.startsWith('https') || (down && u.includes(down))) throw new TypeError('rede'); return new Response(JSON.stringify(u.includes('olinda') ? { value: [row('2026-12-24 11:08:38.1', 5.6779)] } : u.includes('b3.com') ? ibov : incc)) }) as typeof fetch
    const s = new HarveyStore('./', () => new Date(2026, 11, 27), 'mercado', get); await s.init(); await s.sync(true); expect(s.state.marketSync.status).toBe('ok'); expect(Object.keys(s.state.market)).toHaveLength(5)
    down = 'b3.com'; await s.sync(true); expect(s.state.marketSync.status).toBe('error'); expect(s.state.market.ibov?.value).toBe(166987.43)
    const t = new HarveyStore('./', () => new Date(2026, 11, 27), 'mercado', get); await t.init(); expect(t.state.market.usd?.value).toBe(5.6779)
  })
})
describe('feed', () => {
  const pack = packageSchema.parse(JSON.parse(readFileSync('public/content/2026-12-25-inicial.json', 'utf8'))); const radar = radarSchema.parse(JSON.parse(readFileSync('public/radar/radar.json', 'utf8')))
  const input = { articles: pack.articles.map(({ body: _b, cards: _c, ...m }) => ({ ...m, packageFile: 'x.json' })), cards: pack.articles.flatMap((a) => a.cards), bodies: pack.articles.map((a) => a.body), radar }
  const f = buildPulse({ ...input, seed: 'a' })
  it('traz tudo uma única vez', () => { expect(new Set(f.map((s) => s.key)).size).toBe(f.length); expect(f.filter((s) => s.kind === 'article')).toHaveLength(input.articles.length); expect(f.filter((s) => s.kind === 'news')).toHaveLength(radar.items.length) })
  it('começa variado e muda de assunto a cada gesto', () => { const top = f.slice(0, 30); expect(new Set(top.map((s) => s.kind)).size).toBeGreaterThanOrEqual(6); top.forEach((s, i) => { if (i) expect(s.kind).not.toBe(top[i - 1].kind); const a = slideArticle(s); if (a) expect(top.slice(Math.max(0, i - 4), i).map(slideArticle)).not.toContain(a) }) })
  it('outra semente, outra ordem', () => expect(buildPulse({ ...input, seed: 'b' }).map((s) => s.key)).not.toEqual(f.map((s) => s.key)))
  it('vazio não trava', () => expect(buildPulse({ articles: [], cards: [], bodies: [], radar: null, seed: 'a' })).toEqual([]))
})
