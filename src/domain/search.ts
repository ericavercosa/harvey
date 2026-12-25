import { categoryName, SERIES } from './taxonomy.ts'
import type { Article } from './schema.ts'
export const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const STOP = new Set(['a', 'o', 'as', 'os', 'de', 'da', 'do', 'das', 'dos', 'e', 'em', 'um', 'uma', 'no', 'na', 'que', 'para', 'por'])
export function search(articles: Article[], query: string) {
  const all = normalize(query).split(/[^a-z0-9]+/).filter(Boolean)
  const words = all.filter((w) => !STOP.has(w)); const terms = words.length ? words : all
  if (!terms.length) return []
  return articles.map((a) => {
    const title = normalize(a.title); const tags = normalize([...a.tags, ...a.categoryIds.map(categoryName), a.series ? SERIES[a.series] : ''].join(' ')); const text = normalize(a.summary)
    let score = 0
    for (const t of terms) {
      const starts = (s: string) => new RegExp(`(^|[^a-z0-9])${t}`).test(s)
      const s = (starts(title) ? 5 : 0) + (starts(tags) ? 3 : 0) + (starts(text) ? 1 : 0)
      if (!s) return { a, score: 0 }
      score += s
    }
    return { a, score }
  }).filter((r) => r.score > 0).sort((x, y) => y.score - x.score || x.a.title.localeCompare(y.a.title)).map((r) => r.a)
}
