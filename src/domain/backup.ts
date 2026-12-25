import { backupSchema, type Backup } from './schema.ts'
type Data = Backup['data']
export function parseBackup(text: string): { ok: true; backup: Backup } | { ok: false; error: string } {
  let raw: unknown
  try { raw = JSON.parse(text) } catch { return { ok: false, error: 'O arquivo não é um JSON válido.' } }
  const r = backupSchema.safeParse(raw)
  if (r.success) return { ok: true, backup: r.data }
  if ((raw as { app?: string } | null)?.app !== 'harvey') return { ok: false, error: 'Este arquivo não é um backup do Harvey.' }
  const i = r.error.issues[0]
  return { ok: false, error: `O backup está danificado ou é de uma versão incompatível${i.path.length ? ` (problema em “${i.path.join('.')}”)` : ''}.` }
}
function merge<T>(mine: T[], theirs: T[], key: (x: T) => string, newer: (a: T, b: T) => T) {
  const m = new Map(mine.map((x) => [key(x), x]))
  for (const x of theirs) { const cur = m.get(key(x)); m.set(key(x), cur ? newer(cur, x) : x) }
  return [...m.values()]
}
/** Junta por ID. Em conflito, fica o registro mais recente; históricos são somados sem duplicar. */
export function mergeData(mine: Data, theirs: Data): Data {
  const latest = <T extends { updatedAt: string }>(a: T, b: T) => (Date.parse(b.updatedAt) > Date.parse(a.updatedAt) ? b : a)
  const keep = <T>(a: T) => a
  const articles = merge(mine.articles, theirs.articles, (a) => a.id, (a, b) => (b.version > a.version ? b : a))
  const fromBackup = new Set(theirs.articles.filter((b) => { const a = mine.articles.find((x) => x.id === b.id); return !a || b.version > a.version }).map((a) => a.id))
  const pick = <T extends { articleId: string }>(a: T, b: T) => (fromBackup.has(b.articleId) ? b : a)
  const bodies = merge(mine.bodies, theirs.bodies, (b) => b.articleId, pick)
  const has = new Set(bodies.map((b) => b.articleId))
  return {
    prefs: theirs.prefs, articles, bodies,
    cards: merge(mine.cards, theirs.cards, (c) => c.id, pick), questions: merge(mine.questions, theirs.questions, (q) => q.id, keep),
    // O estado de download precisa refletir o texto que de fato está neste aparelho.
    readings: merge(mine.readings, theirs.readings, (r) => r.articleId, latest).map((r) => ({ ...r, downloadedAt: has.has(r.articleId) ? r.downloadedAt ?? r.updatedAt : undefined })),
    collections: merge(mine.collections, theirs.collections, (c) => c.id, latest), cardStates: merge(mine.cardStates, theirs.cardStates, (c) => c.cardId, latest),
    reviewEvents: merge(mine.reviewEvents, theirs.reviewEvents, (e) => e.id, keep),
    studyEvents: merge(mine.studyEvents, theirs.studyEvents, (e) => e.id, (a, b) => (b.activeSeconds > a.activeSeconds ? b : a)),
    requests: merge(mine.requests, theirs.requests, (r) => r.id, keep), attempts: merge(mine.attempts, theirs.attempts, (a) => a.id, (a, b) => (b.answers.length > a.answers.length || (b.completedAt && !a.completedAt) ? b : a)),
  }
}
