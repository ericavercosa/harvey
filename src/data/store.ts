import { useSyncExternalStore } from 'react'
import { DEFAULT_PRIORITIES } from '../domain/taxonomy.ts'
import { addDays, dayKey } from '../domain/dates.ts'
import { review } from '../domain/srs.ts'
import { mergeData } from '../domain/backup.ts'
import { surprise as pickSurprise } from '../domain/recommend.ts'
import { indexSchema, packageSchema, radarSchema, type Article, type Attempt, type Backup, type Body, type Card, type CardState, type Collection, type ContentRequest, type DataPackage, type Prefs, type Question, type Radar, type Rating, type Reading, type ReviewEvent, type StudyEvent } from '../domain/schema.ts'
import { IBOV_URL, marketSchema, parseIbov, parseMonthly, parsePtax, ptaxUrl, sgsUrl, type Market } from '../domain/market.ts'
import { openHarvey, STORES, type DB, type StoreName } from './db.ts'

type Dict<T> = Record<string, T>
export interface SyncState { status: 'idle' | 'loading' | 'ok' | 'offline' | 'error'; message?: string; lastSuccessAt?: string; newArticles?: number }
export interface State {
  ready: boolean; storageOk: boolean; articles: Dict<Article>; cards: Dict<Card>; questions: Dict<Question>; downloaded: Dict<true>
  readings: Dict<Reading>; collections: Dict<Collection>; cardStates: Dict<CardState>; reviewEvents: ReviewEvent[]; studyEvents: Dict<StudyEvent>
  requests: Dict<ContentRequest>; attempts: Dict<Attempt>; prefs: Prefs; radar: Radar | null; market: Market; marketSync: SyncState; surprises: string[]; imported: Dict<string>; sync: SyncState; radarSync: SyncState
}
export const defaultPrefs = (): Prefs => ({ schemaVersion: 1, priorityCategoryIds: [...DEFAULT_PRIORITIES], theme: 'system', language: 'pt-BR', newCardsPerDay: 10, wordsPerMinute: 220, autoDownload: true, textSize: 'normal', onboardingCompleted: false })
const empty = (): State => ({
  ready: false, storageOk: true, articles: {}, cards: {}, questions: {}, downloaded: {}, readings: {}, collections: {}, cardStates: {}, reviewEvents: [], studyEvents: {},
  requests: {}, attempts: {}, prefs: defaultPrefs(), radar: null, market: {}, marketSync: { status: 'idle' }, surprises: [], imported: {}, sync: { status: 'idle' }, radarSync: { status: 'idle' },
})
export const uid = () => (typeof globalThis.crypto?.randomUUID === "function" ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`)
const byKey = <T,>(list: T[], k: (x: T) => string): Dict<T> => Object.fromEntries(list.map((x) => [k(x), x]))
/** Aumentar quando os artigos ganharem campos novos: versões antigas do app descartam o que não conhecem, e o conteúdo precisa ser relido. */
const CONTENT_FORMAT = 2
const stamp = (generatedAt: string) => `${CONTENT_FORMAT}:${generatedAt}`
type Write = { store: StoreName; value?: unknown; key?: string; del?: string }

/** Fotos ficam em um cache próprio, compartilhado com o service worker. Sem foto, o artigo continua legível. */
const PHOTOS = 'fotos'
const photos = {
  async add(urls: string[]) { if (typeof caches === 'undefined') return; const c = await caches.open(PHOTOS); for (const u of urls) if (!(await c.match(u))) await c.add(u).catch(() => {}) },
  async remove(u: string) { if (typeof caches !== 'undefined') await (await caches.open(PHOTOS)).delete(u) },
  async clear() { if (typeof caches !== 'undefined') await caches.delete(PHOTOS) },
}
export class HarveyStore {
  state = empty()
  private listeners = new Set<() => void>()
  private db: DB | null = null
  private memoryBodies = new Map<string, Body>()
  private lastAuto = 0
  private running: Promise<void> | null = null
  constructor(private base = './', private now = () => new Date(), private dbName = 'harvey', private get: typeof fetch = (...a) => fetch(...a)) {}

  subscribe = (l: () => void) => { this.listeners.add(l); return () => { this.listeners.delete(l) } }
  snapshot = () => this.state
  private set(p: Partial<State>) { this.state = { ...this.state, ...p }; this.listeners.forEach((l) => l()) }

  /** Tudo em uma transação: ou grava por inteiro, ou não grava nada. */
  private async write(ops: Write[], clear: StoreName[] = []) {
    if (!this.db) return false
    try {
      const names = [...new Set([...ops.map((o) => o.store), ...clear])]; if (!names.length) return true
      const tx = this.db.transaction(names, 'readwrite')
      const work: Promise<unknown>[] = clear.map((s) => tx.objectStore(s).clear())
      for (const o of ops) { const s = tx.objectStore(o.store); work.push(o.del !== undefined ? s.delete(o.del) : o.store === 'kv' ? s.put(o.value as never, o.key!) : s.put(o.value as never)) }
      await Promise.all([...work, tx.done]); return true
    } catch (e) { console.error('Falha ao gravar', e); this.set({ storageOk: false }); return false }
  }

  async init() {
    try {
      this.db = await openHarvey(this.dbName)
      const d = this.db
      const [articles, bodyKeys, cards, questions, readings, collections, cardStates, reviewEvents, studyEvents, requests, attempts, prefs, radar, surprises, imported, lastSync, lastRadar, market, lastMarket] = await Promise.all([
        d.getAll('articles'), d.getAllKeys('bodies'), d.getAll('cards'), d.getAll('questions'), d.getAll('readings'), d.getAll('collections'), d.getAll('cardStates'), d.getAll('reviewEvents'),
        d.getAll('studyEvents'), d.getAll('requests'), d.getAll('attempts'), d.get('kv', 'prefs'), d.get('kv', 'radar'), d.get('kv', 'surprises'), d.get('kv', 'imported'), d.get('kv', 'lastSync'), d.get('kv', 'lastRadar'), d.get('kv', 'market'), d.get('kv', 'lastMarket'),
      ])
      this.set({
        articles: byKey(articles, (a) => a.id), downloaded: Object.fromEntries(bodyKeys.map((k) => [k, true as const])), cards: byKey(cards, (c) => c.id), questions: byKey(questions, (q) => q.id),
        readings: byKey(readings, (r) => r.articleId), collections: byKey(collections, (c) => c.id), cardStates: byKey(cardStates, (c) => c.cardId), reviewEvents, studyEvents: byKey(studyEvents, (e) => e.id),
        requests: byKey(requests, (r) => r.id), attempts: byKey(attempts, (a) => a.id), prefs: { ...defaultPrefs(), ...(prefs as Prefs | undefined) }, radar: (radar as Radar) ?? null, market: marketSchema.safeParse(market).data ?? {}, marketSync: { status: 'idle', lastSuccessAt: lastMarket as string | undefined },
        surprises: (surprises as string[]) ?? [], imported: (imported as Dict<string>) ?? {}, sync: { status: 'idle', lastSuccessAt: lastSync as string | undefined }, radarSync: { status: 'idle', lastSuccessAt: lastRadar as string | undefined }, ready: true,
      })
    } catch (e) { console.error('Armazenamento indisponível', e); this.db = null; this.set({ storageOk: false, ready: true }) }
  }

  // ---------- Atualização ----------
  sync(manual = false): Promise<void> {
    if (this.running) return this.running
    const t = this.now().getTime()
    if (!manual && t - this.lastAuto < 10 * 60_000) return Promise.resolve()
    this.lastAuto = t
    this.running = Promise.all([this.syncContent(), this.syncRadar(), this.syncMarket()]).then(() => {}).finally(() => { this.running = null })
    return this.running
  }
  private failure(e: unknown): SyncState {
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false
    return offline ? { status: 'offline', message: 'Você está sem internet.' } : { status: 'error', message: e instanceof TypeError ? 'Não foi possível conectar.' : 'O conteúdo recebido não pôde ser usado.' }
  }
  private async json(path: string) { const r = await this.get(this.base + path, { cache: 'no-store' }); if (!r.ok) throw new TypeError(`HTTP ${r.status}`); return r.json() }
  private async syncContent() {
    const prev = this.state.sync; this.set({ sync: { ...prev, status: 'loading' } })
    let added = 0
    try {
      const index = indexSchema.parse(await this.json('content/index.json'))
      for (const p of [...index.packages].sort((a, b) => a.generatedAt.localeCompare(b.generatedAt))) {
        if (this.state.imported[p.id] === stamp(p.generatedAt)) continue
        added += await this.importPackage(packageSchema.parse(await this.json('content/' + p.file)), p.file)
      }
      const at = this.now().toISOString(); await this.write([{ store: 'kv', key: 'lastSync', value: at }])
      this.set({ sync: { status: 'ok', lastSuccessAt: at, newArticles: added } }); void this.keepPhotos()
    } catch (e) { console.warn('Conteúdo não atualizado', e); this.set({ sync: { ...this.failure(e), lastSuccessAt: prev.lastSuccessAt } }) }
  }
  private async syncRadar() {
    const prev = this.state.radarSync; this.set({ radarSync: { ...prev, status: 'loading' } })
    try {
      const radar = radarSchema.parse(await this.json('radar/radar.json')); const at = this.now().toISOString()
      await this.write([{ store: 'kv', key: 'radar', value: radar }, { store: 'kv', key: 'lastRadar', value: at }])
      this.set({ radar, radarSync: { status: 'ok', lastSuccessAt: at } })
    } catch (e) { console.warn('Radar não atualizado', e); this.set({ radarSync: { ...this.failure(e), lastSuccessAt: prev.lastSuccessAt } }) }
  }
  /** Cada índice falha sozinho: o que não vier mantém o último valor, com a data dele. */
  private async syncMarket() {
    const prev = this.state.marketSync; this.set({ marketSync: { ...prev, status: 'loading' } })
    const load = async (u: string) => { const r = await this.get(u, { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(15_000) }); if (!r.ok) throw new TypeError(`HTTP ${r.status}`); return r.json() as Promise<unknown> }
    const jobs: { [K in keyof Market]-?: Promise<Market[K]> } = {
      usd: load(ptaxUrl('USD', this.now())).then(parsePtax), eur: load(ptaxUrl('EUR', this.now())).then(parsePtax), ibov: load(IBOV_URL).then(parseIbov),
      incc: load(sgsUrl(7456, 12)).then(parseMonthly), ipca: load(sgsUrl(433, 12)).then(parseMonthly),
    }
    const keys = Object.keys(jobs) as (keyof Market)[]; const done = await Promise.allSettled(Object.values(jobs)); const failed = done.filter((r) => r.status === 'rejected')
    const market = { ...this.state.market, ...Object.fromEntries(done.flatMap((r, i) => r.status === 'fulfilled' ? [[keys[i], r.value]] : [])) } as Market
    const at = failed.length === keys.length ? prev.lastSuccessAt : this.now().toISOString()
    this.set({ market, marketSync: { ...(failed.length ? this.failure(new TypeError()) : { status: 'ok' as const }), lastSuccessAt: at } })
    if (failed.length < keys.length) await this.write([{ store: 'kv', key: 'market', value: market }, { store: 'kv', key: 'lastMarket', value: at }])
  }
  /** Textos já baixados, para as curiosidades do feed. */
  async bodies(): Promise<Body[]> { return (await this.db?.getAll('bodies').catch(() => undefined)) ?? [...this.memoryBodies.values()] }
  /** Atualiza só o conteúdo editorial. Progresso, coleções e histórico não são tocados, exceto cartões de artigos corrigidos. */
  async importPackage(pack: DataPackage, file: string) {
    const s = this.state; const ops: Write[] = []; const articles = { ...s.articles }; const cards = { ...s.cards }; const cardStates = { ...s.cardStates }; const downloaded = { ...s.downloaded }; const readings = { ...s.readings }
    let added = 0; const nowIso = this.now().toISOString(); const today = dayKey(this.now())
    for (const { body, cards: incoming, ...meta } of pack.articles) {
      const old = articles[meta.id]; if (old && old.version > meta.version) continue
      const article: Article = { ...meta, packageFile: file }
      articles[meta.id] = article; ops.push({ store: 'articles', value: article }); if (!old) added++
      if (old ? downloaded[meta.id] : s.prefs.autoDownload) {
        downloaded[meta.id] = true; ops.push({ store: 'bodies', value: body }); this.memoryBodies.set(meta.id, body)
        const r = { ...this.reading(meta.id), ...readings[meta.id], downloadedAt: nowIso, updatedAt: nowIso }; readings[meta.id] = r; ops.push({ store: 'readings', value: r })
      } else this.memoryBodies.delete(meta.id)
      const material = old && meta.version > old.version && meta.corrections.length > old.corrections.length && meta.corrections.slice(old.corrections.length).some((c) => c.material)
      const keep = new Set(incoming.map((c) => c.id))
      for (const c of Object.values(cards)) if (c.articleId === meta.id && !keep.has(c.id)) { delete cards[c.id]; delete cardStates[c.id]; ops.push({ store: 'cards', del: c.id }, { store: 'cardStates', del: c.id }) }
      for (const c of incoming) {
        cards[c.id] = c; ops.push({ store: 'cards', value: c })
        const st = cardStates[c.id]
        if (material && st) { const n: CardState = { ...st, needsCheck: true, dueDay: today, updatedAt: nowIso }; cardStates[c.id] = n; ops.push({ store: 'cardStates', value: n }) }
      }
    }
    const questions = { ...s.questions, ...byKey(pack.questions, (q) => q.id) }; for (const q of pack.questions) ops.push({ store: 'questions', value: q })
    const imported = { ...s.imported, [pack.packageId]: stamp(pack.generatedAt) }; ops.push({ store: 'kv', key: 'imported', value: imported })
    this.set({ articles, cards, cardStates, downloaded, readings, questions, imported })
    await this.write(ops); return added
  }

  // ---------- Leitura ----------
  photo(a: Article) { return a.image && `${this.base}media/${a.image.file}` }
  /** Garante a foto de cada artigo baixado. Falhas não atrapalham a leitura e são tentadas de novo na próxima atualização. */
  private keepPhotos() { return photos.add(Object.keys(this.state.downloaded).map((id) => this.state.articles[id]).filter((a) => a?.image).map((a) => this.photo(a)!)).catch(() => {}) }
  reading(id: string): Reading { return this.state.readings[id] ?? { articleId: id, status: 'unread', known: false, saved: false, updatedAt: this.now().toISOString() } }
  updateReading(id: string, patch: Partial<Reading>) {
    const r = { ...this.reading(id), ...patch, updatedAt: this.now().toISOString() }
    this.set({ readings: { ...this.state.readings, [id]: r } }); return this.write([{ store: 'readings', value: r }])
  }
  open(id: string) { if (this.reading(id).status === 'unread') this.updateReading(id, { status: 'reading' }) }
  async complete(id: string, depth: 'summary' | 'full') {
    const r = this.reading(id); const deeper = r.depth === 'full' ? 'full' : depth
    await this.updateReading(id, { status: 'completed', depth: deeper, readAt: r.readAt ?? this.now().toISOString() }); await this.addCards(id)
  }
  async undoComplete(id: string) {
    await this.updateReading(id, { status: 'reading', depth: undefined, readAt: undefined })
    const drop = Object.values(this.state.cardStates).filter((c) => c.articleId === id && c.state === 'new'); const cardStates = { ...this.state.cardStates }
    drop.forEach((c) => delete cardStates[c.cardId]); this.set({ cardStates }); await this.write(drop.map((c) => ({ store: 'cardStates' as const, del: c.cardId })))
  }
  async addCards(id: string) {
    const at = this.now().toISOString()
    const fresh = Object.values(this.state.cards).filter((c) => c.articleId === id && !this.state.cardStates[c.id]).map((c): CardState => ({ cardId: c.id, articleId: id, state: 'new', dueDay: dayKey(this.now()), intervalDays: 0, addedAt: at, updatedAt: at }))
    if (!fresh.length) return
    this.set({ cardStates: { ...this.state.cardStates, ...byKey(fresh, (c) => c.cardId) } }); await this.write(fresh.map((value) => ({ store: 'cardStates' as const, value })))
  }
  /** Lê do aparelho; se não houver cópia, busca na internet sem guardar. */
  async body(id: string): Promise<Body> {
    if (this.state.downloaded[id]) { const b = this.memoryBodies.get(id) ?? (await this.db?.get('bodies', id)); if (b) { this.memoryBodies.set(id, b); return b } }
    const pack = packageSchema.parse(await this.json('content/' + this.state.articles[id].packageFile))
    const found = pack.articles.find((a) => a.id === id); if (!found) throw new Error('Artigo ausente do pacote'); return found.body
  }
  async download(id: string) {
    const body = await this.body(id); const ok = await this.write([{ store: 'bodies', value: body }]); if (!ok) throw new Error('Sem espaço ou armazenamento indisponível')
    this.memoryBodies.set(id, body); this.set({ downloaded: { ...this.state.downloaded, [id]: true } }); await this.updateReading(id, { downloadedAt: this.now().toISOString() }); void this.keepPhotos()
  }
  async removeDownload(id: string) {
    const downloaded = { ...this.state.downloaded }; delete downloaded[id]; this.memoryBodies.delete(id); this.set({ downloaded })
    const photo = this.photo(this.state.articles[id]); if (photo) await photos.remove(photo).catch(() => {})
    await this.write([{ store: 'bodies', del: id }]); await this.updateReading(id, { downloadedAt: undefined })
  }
  recordStudy(e: StudyEvent) { if (e.activeSeconds < 1) return; this.set({ studyEvents: { ...this.state.studyEvents, [e.id]: e } }); void this.write([{ store: 'studyEvents', value: e }]) }
  surprise(random = Math.random) {
    const a = pickSurprise(Object.values(this.state.articles), this.state.readings, this.state.surprises, random); if (!a) return undefined
    const surprises = [...this.state.surprises, a.id].slice(-20); this.set({ surprises }); void this.write([{ store: 'kv', key: 'surprises', value: surprises }]); return a
  }

  // ---------- Revisão ----------
  async rate(cardId: string, rating: Rating) {
    const st = this.state.cardStates[cardId]; if (!st) return
    const r = review(st, rating, this.now(), uid())
    this.set({ cardStates: { ...this.state.cardStates, [cardId]: r.state }, reviewEvents: [...this.state.reviewEvents, r.event] })
    await this.write([{ store: 'cardStates', value: r.state }, { store: 'reviewEvents', value: r.event }])
  }

  // ---------- Coleções, pedidos, diagnóstico, preferências ----------
  private put<K extends 'collections' | 'requests' | 'attempts'>(store: K, id: string, value: State[K][string]) { this.set({ [store]: { ...this.state[store], [id]: value } } as Partial<State>); return this.write([{ store, value }]) }
  private del(store: 'collections' | 'requests', id: string) { const next = { ...this.state[store] }; delete next[id]; this.set({ [store]: next } as Partial<State>); return this.write([{ store, del: id }]) }
  async createCollection(title: string, articleIds: string[] = []) { const at = this.now().toISOString(); const id = uid(); await this.put('collections', id, { id, title: title.trim().slice(0, 80), articleIds, createdAt: at, updatedAt: at }); return id }
  editCollection(id: string, patch: Partial<Pick<Collection, 'title' | 'articleIds'>>) { return this.put('collections', id, { ...this.state.collections[id], ...patch, updatedAt: this.now().toISOString() }) }
  toggleInCollection(id: string, articleId: string) { const c = this.state.collections[id]; return this.editCollection(id, { articleIds: c.articleIds.includes(articleId) ? c.articleIds.filter((a) => a !== articleId) : [...c.articleIds, articleId] }) }
  deleteCollection(id: string) { return this.del('collections', id) }
  addRequest(query: string) { const id = uid(); return this.put('requests', id, { id, query: query.trim().slice(0, 200), status: 'queued', createdAt: this.now().toISOString() }) }
  deleteRequest(id: string) { return this.del('requests', id) }
  saveAttempt(a: Attempt) { return this.put('attempts', a.id, a) }
  setPrefs(p: Partial<Prefs>) { const prefs = { ...this.state.prefs, ...p }; this.set({ prefs }); return this.write([{ store: 'kv', key: 'prefs', value: prefs }]) }

  // ---------- Backup ----------
  async exportBackup(): Promise<Backup> {
    const s = this.state; const v = <T,>(d: Dict<T>) => Object.values(d)
    const bodies = this.db ? await this.db.getAll('bodies') : [...this.memoryBodies.values()]
    return { app: 'harvey', format: 1, exportedAt: this.now().toISOString(), data: { prefs: s.prefs, articles: v(s.articles), bodies, cards: v(s.cards), questions: v(s.questions), readings: v(s.readings), collections: v(s.collections), cardStates: v(s.cardStates), reviewEvents: s.reviewEvents, studyEvents: v(s.studyEvents), requests: v(s.requests), attempts: v(s.attempts) } }
  }
  async importBackup(b: Backup) {
    const d = mergeData((await this.exportBackup()).data, b.data); const { prefs, ...lists } = d
    const ops: Write[] = [{ store: 'kv', key: 'prefs', value: prefs }]
    for (const [store, values] of Object.entries(lists)) for (const value of values) ops.push({ store: store as StoreName, value })
    if (!(await this.write(ops))) throw new Error('Não foi possível gravar o backup.')
    this.memoryBodies.clear(); await this.init()
  }
  async wipe() { if (!(await this.write([], [...STORES]))) throw new Error('Não foi possível apagar.'); await photos.clear().catch(() => {}); this.memoryBodies.clear(); this.lastAuto = 0; this.state = empty(); await this.init() }
  tomorrow() { return addDays(dayKey(this.now()), 1) }
}
export const store = new HarveyStore(import.meta.env?.BASE_URL ?? './')
export const useHarvey = () => useSyncExternalStore(store.subscribe, store.snapshot)
