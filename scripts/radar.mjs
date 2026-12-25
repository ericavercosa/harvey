// Coleta manchetes de feeds públicos e um sinal real de interesse. Sem chaves, sem IA. Uso: npm run radar
import { writeFile, readFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { pathToFileURL } from 'node:url'
import { radarSchema } from '../src/domain/schema.ts'

export const FEEDS = [
  { source: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml', categoryId: 'economia', max: 6 },
  { source: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/internacional/feed.xml', categoryId: 'geopolitica', max: 6 },
  { source: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/esportes/feed.xml', categoryId: 'esportes', max: 6 },
  { source: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/cultura/feed.xml', categoryId: 'arte-cultura', max: 5 },
  { source: 'Agência Brasil', url: 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml', max: 8 },
  { source: 'ONU News', url: 'https://news.un.org/feed/subscribe/pt/news/all/rss.xml', categoryId: 'geopolitica', max: 6 },
  { source: 'Agência Câmara', url: 'https://www.camara.leg.br/noticias/rss/ultimas-noticias', categoryId: 'politica-sociedade', max: 5 },
  { source: 'Jornal da USP', url: 'https://jornal.usp.br/feed/', categoryId: 'ciencia', max: 6 },
  { source: 'The Conversation Brasil', url: 'https://theconversation.com/br/articles.atom', categoryId: 'ciencia', max: 6 },
]
const DAY = 86_400_000
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”' }
const decode = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m))
const clean = (s = '') => decode(decode(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'))).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const tag = (x, t) => x.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`, 'i'))?.[1]
export function canonical(u) {
  const url = new URL(u); url.hash = ''; url.protocol = 'https:'
  for (const k of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid|ref$|origin$)/.test(k)) url.searchParams.delete(k)
  url.pathname = url.pathname.replace(/\/+$/, '') || '/'; return url.toString()
}
export function parseFeed(xml) {
  return [...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)].flatMap(([, kind, x]) => {
    const link = kind.toLowerCase() === 'entry' ? (x.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/i) ?? x.match(/<link[^>]*href="([^"]+)"/i))?.[1] : clean(tag(x, 'link'))
    const date = Date.parse(clean(tag(x, 'pubDate') ?? tag(x, 'published') ?? tag(x, 'dc:date') ?? tag(x, 'updated') ?? '')); const title = clean(tag(x, 'title'))
    if (!title || !link || Number.isNaN(date)) return []
    try { return [{ title, url: canonical(decode(link)), publishedAt: new Date(date).toISOString() }] } catch { return [] }
  })
}
const STOP = new Set('a o as os de da do das dos e em no na nos nas um uma por para com que ao aos sobre se sua seu mais após diz é são'.split(' '))
const tokens = (s) => new Set(s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w)))
export function similar(a, b) { const x = tokens(a); const y = tokens(b); const both = [...x].filter((w) => y.has(w)).length; return both >= 3 && both / Math.min(x.size, y.size) >= 0.6 }
/** Mesmo endereço ou manchetes muito próximas viram uma entrada só, com as outras fontes listadas. */
export function dedupe(items) {
  const out = []
  for (const it of [...items].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))) {
    const twin = out.find((o) => o.url === it.url || similar(o.title, it.title))
    if (!twin) { out.push({ ...it, alsoIn: [] }); continue }
    twin.categoryId ??= it.categoryId
    if (twin.source !== it.source && !twin.alsoIn.some((s) => s.source === it.source)) twin.alsoIn.push({ source: it.source, url: it.url })
  }
  return out
}
async function get(url, tries = 2) {
  for (let i = 1; ; i++) try { const r = await fetch(url, { headers: { 'user-agent': 'HarveyRadar/1.0 (leitor pessoal de RSS)' }, signal: AbortSignal.timeout(20_000) }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r } catch (e) { if (i >= tries) throw e }
}
const SKIP = /^(Wikip[ée]dia|Especial|Ficheiro|Portal|Categoria|Predefini[cç][aã]o|Ajuda|Usu[aá]rio.*|Lista_de|Mortes_em)[:_]?|porn|xvideos|xhamster|xnxx|onlyfans|fatal_model|sexo|sexual/i
const ymd = (d) => d.toISOString().slice(0, 10)
/** Páginas da Wikipédia em português lidas pelo menos 3 vezes mais que na média dos 7 dias anteriores. */
export function rising(todayList, previous, max = 6) {
  const avg = (t) => previous.reduce((s, m) => s + (m.get(t) ?? 0), 0) / Math.max(1, previous.length)
  const picked = []
  for (const { article, views } of todayList) {
    if (SKIP.test(article) || views < 1500) continue
    const base = avg(article); const ratio = views / Math.max(base, 300); if (ratio < 3) continue
    const title = article.replaceAll('_', ' '); const t = tokens(title)
    if (picked.some((p) => [...tokens(p.title)].some((w) => t.has(w) && w.length > 3))) continue // mesma família de assunto
    picked.push({ title, url: `https://pt.wikipedia.org/wiki/${encodeURIComponent(article)}`, views, ratio: Math.round(ratio * 10) / 10 })
    if (picked.length === max) break
  }
  return picked
}
async function trends(now) {
  const day = async (d) => { const [y, m, dd] = ymd(d).split('-'); const j = await (await get(`https://wikimedia.org/api/rest_v1/metrics/pageviews/top/pt.wikipedia/all-access/${y}/${m}/${dd}`)).json(); return j.items[0].articles }
  let last, list
  for (let back = 1; back <= 3 && !list; back++) { last = new Date(now - back * DAY); list = await day(last).catch(() => undefined) }
  if (!list) throw new Error('sem dados recentes')
  const prev = (await Promise.allSettled(Array.from({ length: 7 }, (_, i) => day(new Date(last - (i + 1) * DAY))))).flatMap((r) => (r.status === 'fulfilled' ? [new Map(r.value.map((a) => [a.article, a.views]))] : []))
  if (prev.length < 4) throw new Error('histórico insuficiente para comparar')
  return { date: ymd(last), method: 'Páginas da Wikipédia em português lidas pelo menos 3 vezes mais que na média dos 7 dias anteriores. Mede curiosidade, não importância.', source: 'Wikimedia, estatísticas públicas de acesso', sourceUrl: 'https://pageviews.wmcloud.org/topviews/?project=pt.wikipedia.org', items: rising(list, prev) }
}
export async function collect(now = Date.now()) {
  const failures = []
  const lists = await Promise.all(FEEDS.map(async (f) => {
    try { const items = parseFeed(await (await get(f.url)).text()).filter((i) => { const t = Date.parse(i.publishedAt); return t > now - 3 * DAY && t < now + DAY / 4 }); return items.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, f.max).map((i) => ({ ...i, source: f.source, ...(f.categoryId ? { categoryId: f.categoryId } : {}) })) }
    catch (e) { failures.push(`${f.source}: ${e.message}`); return [] }
  }))
  const t = await trends(now).catch((e) => { failures.push(`Wikimedia: ${e.message}`); return null })
  const items = dedupe(lists.flat()).slice(0, 40).map((i) => ({ id: createHash('sha256').update(i.url).digest('hex').slice(0, 16), ...i }))
  return radarSchema.parse({ schemaVersion: 1, generatedAt: new Date(now).toISOString(), items, trends: t?.items.length ? t : null, failures })
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = path.resolve(import.meta.dirname, '../public/radar/radar.json'); const r = await collect()
  // Falha geral não apaga o que já estava publicado.
  if (!r.items.length) { console.error('Nenhuma manchete coletada; arquivo anterior mantido.\n' + r.failures.join('\n')); await readFile(file).catch(() => { process.exitCode = 1 }); process.exit() }
  await mkdir(path.dirname(file), { recursive: true }); await writeFile(file, JSON.stringify(r, null, 1))
  console.log(`${r.items.length} manchetes, ${r.trends?.items.length ?? 0} assuntos em alta${r.failures.length ? `\nFalhas:\n- ${r.failures.join('\n- ')}` : ''}`)
}
