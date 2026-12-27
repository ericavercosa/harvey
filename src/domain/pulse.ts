import { hash } from './recommend.ts'
import type { Article, Body, Card, Radar } from './schema.ts'

type Extra = { articleId: string }
export type Slide = { key: string } & (
  | { kind: 'article'; article: Article }
  | ({ kind: 'question'; question: string; answer: string } & Extra)
  | ({ kind: 'term'; term: string; definition: string } & Extra)
  | ({ kind: 'date'; label: string; description: string } & Extra)
  | ({ kind: 'hook'; text: string } & Extra)
  | { kind: 'news'; item: Radar['items'][number] }
  | { kind: 'trend'; item: NonNullable<Radar['trends']>['items'][number]; date: string })
type Kind = Slide['kind']
const PATTERN: Kind[] = ['article', 'question', 'news', 'term', 'article', 'date', 'news', 'hook', 'article', 'trend', 'question', 'news', 'term', 'article', 'date']
export const slideArticle = (s: Slide) => s.kind === 'article' ? s.article.id : 'articleId' in s ? s.articleId : undefined

/** Mistura leituras, curiosidades e manchetes. `articles` já vem na ordem de preferência; o resto é embaralhado pela semente. */
export function buildPulse({ articles, cards, bodies, radar, seed }: { articles: Article[]; cards: Card[]; bodies: Body[]; radar: Radar | null; seed: string }): Slide[] {
  const by: Record<Kind, Slide[]> = {
    article: articles.map((article) => ({ key: `a:${article.id}`, kind: 'article', article })),
    question: cards.map((c) => ({ key: `q:${c.id}`, kind: 'question', question: c.question, answer: c.answer, articleId: c.articleId })),
    term: bodies.flatMap((b) => b.glossaryTerms.map((t): Slide => ({ key: `t:${b.articleId}:${t.term}`, kind: 'term', term: t.term, definition: t.definition, articleId: b.articleId }))),
    date: bodies.flatMap((b) => b.timelineEvents.map((e, i): Slide => ({ key: `d:${b.articleId}:${i}`, kind: 'date', label: e.label, description: e.description, articleId: b.articleId }))),
    hook: bodies.flatMap((b): Slide[] => b.conversationHook ? [{ key: `h:${b.articleId}`, kind: 'hook', text: b.conversationHook, articleId: b.articleId }] : []),
    news: (radar?.items ?? []).map((item) => ({ key: `n:${item.id}`, kind: 'news', item })),
    trend: (radar?.trends?.items ?? []).map((item) => ({ key: `r:${item.url}`, kind: 'trend', item, date: radar!.trends!.date })),
  }
  for (const k of Object.keys(by) as Kind[]) if (k !== 'article') by[k].sort((x, y) => hash(seed + x.key) - hash(seed + y.key))
  const out: Slide[] = []; const total = Object.values(by).reduce((n, l) => n + l.length, 0)
  for (let i = 0; out.length < total; i++) {
    const kind = PATTERN[i % PATTERN.length]; if (!by[kind].length) continue
    // Evita voltar ao mesmo artigo em cartões próximos: a ideia é mudar de assunto a cada gesto.
    const recent = new Set(out.slice(-4).map(slideArticle)); const free = by[kind].findIndex((s) => { const a = slideArticle(s); return !a || !recent.has(a) })
    out.push(...by[kind].splice(Math.max(0, free), 1))
  }
  return out
}
