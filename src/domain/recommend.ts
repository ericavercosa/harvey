import { CATEGORIES } from './taxonomy.ts'
import type { Article, Prefs, Reading } from './schema.ts'

export type Readings = Record<string, Reading>
type Bucket = 'current' | 'priority' | 'other' | 'discovery'
export interface FeedMix { items: Article[]; counts: Record<Bucket, number>; notes: string[] }
export const WINDOW = 20
const TARGET: Record<Bucket, number> = { current: 10, priority: 6, other: 3, discovery: 1 }
// Ordem que espalha os tipos: atualidade e conhecimento geral se alternam.
const PATTERN: Bucket[] = ['current', 'priority', 'current', 'other', 'current', 'priority', 'current', 'priority', 'current', 'discovery', 'current', 'priority', 'current', 'other', 'current', 'priority', 'current', 'priority', 'current', 'other']

export function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) } return (h >>> 0) / 4294967296 }

export function readsByCategory(articles: Article[], readings: Readings) {
  const n: Record<string, number> = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0]))
  for (const a of articles) if (readings[a.id]?.status === 'completed') n[a.categoryIds[0]]++
  return n
}
/** Peso moderado: reduz, nunca bloqueia (mínimo 0,4). */
export function affinity(articles: Article[], readings: Readings) {
  const w: Record<string, number> = {}
  for (const a of articles) {
    const r = readings[a.id]; if (!r) continue
    const f = (r.feedback === 'not_interesting' ? 0.85 : r.feedback === 'liked' ? 1.12 : 1)
    if (f === 1) continue
    for (const k of [`c:${a.categoryIds[0]}`, `s:${a.series ?? '-'}`]) w[k] = Math.min(1.6, Math.max(0.4, (w[k] ?? 1) * f))
  }
  return (a: Article) => (w[`c:${a.categoryIds[0]}`] ?? 1) * (w[`s:${a.series ?? '-'}`] ?? 1)
}

export function buildFeed(articles: Article[], readings: Readings, prefs: Pick<Prefs, 'priorityCategoryIds'>, day: string, size = WINDOW): FeedMix {
  const pri = new Set(prefs.priorityCategoryIds)
  const pool = articles.filter((a) => readings[a.id]?.status !== 'completed' && !readings[a.id]?.known)
  const aff = affinity(articles, readings); const reads = readsByCategory(articles, readings)
  const outside = pool.filter((a) => a.type === 'general' && !pri.has(a.categoryIds[0]))
  const least = Math.min(...outside.map((a) => reads[a.categoryIds[0]]), Infinity)
  // O artigo "fora do padrão" sai de uma das categorias menos lidas e conta uma única vez.
  const discoveryPick = outside.filter((a) => reads[a.categoryIds[0]] === least).sort((x, y) => hash(day + 'd' + y.id) - hash(day + 'd' + x.id))[0]
  const newest = Math.max(...pool.map((a) => Date.parse(a.publishedAt)), 0)
  const score = (a: Article) => {
    const age = (newest - Date.parse(a.publishedAt)) / 86_400_000
    return aff(a) * (0.5 + 0.5 * hash(day + a.id)) * (a.type === 'current_affairs' ? 1 / (1 + age / 14) : 1 / (1 + age / 120)) * (readings[a.id]?.status === 'reading' ? 1.2 : 1)
  }
  const buckets: Record<Bucket, Article[]> = { current: [], priority: [], other: [], discovery: [] }
  for (const a of pool) buckets[a.type === 'current_affairs' ? 'current' : pri.has(a.categoryIds[0]) ? 'priority' : a === discoveryPick ? 'discovery' : 'other'].push(a)
  for (const b of Object.values(buckets)) b.sort((x, y) => score(y) - score(x) || x.id.localeCompare(y.id))
  const available = Object.fromEntries(Object.entries(buckets).map(([k, v]) => [k, v.length])) as Record<Bucket, number>
  const counts: Record<Bucket, number> = { current: 0, priority: 0, other: 0, discovery: 0 }
  const items: Article[] = []
  const order: Bucket[] = ['priority', 'other', 'current', 'discovery']
  for (let i = 0; items.length < Math.min(size, pool.length); i++) {
    const want = PATTERN[i % PATTERN.length]
    const from = buckets[want].length ? want : order.find((b) => buckets[b].length)!
    items.push(buckets[from].shift()!); counts[from]++
  }
  const notes: string[] = []
  if (pool.length >= 1) {
    if (available.current < TARGET.current) notes.push(`há ${available.current} ${available.current === 1 ? 'atualidade não lida' : 'atualidades não lidas'}, e o ideal seriam ${TARGET.current}`)
    if (pri.size && available.priority < TARGET.priority) notes.push(`há ${available.priority} de conhecimentos gerais nos seus temas prioritários, e o ideal seriam ${TARGET.priority}`)
  }
  return { items, counts, notes }
}

export function surprise(articles: Article[], readings: Readings, recent: string[], random: () => number): Article | undefined {
  const reads = readsByCategory(articles, readings)
  let pool = articles.filter((a) => readings[a.id]?.status !== 'completed' && !readings[a.id]?.known)
  const unseen = pool.filter((a) => !recent.slice(-8).includes(a.id))
  if (unseen.length) pool = unseen
  if (!pool.length) return undefined
  const seenCats = articles.filter((a) => recent.slice(-8).includes(a.id)).map((a) => a.categoryIds[0])
  const weight = (a: Article) => reads[a.categoryIds[0]] + seenCats.filter((c) => c === a.categoryIds[0]).length
  const min = Math.min(...pool.map(weight))
  const best = pool.filter((a) => weight(a) === min)
  return best[Math.min(best.length - 1, Math.floor(random() * best.length))]
}
