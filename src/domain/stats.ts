import { addDays, dayKey } from './dates.ts'
import type { Article, Attempt, Question, Reading, ReviewEvent, StudyEvent } from './schema.ts'
export function studyStats(study: StudyEvent[], readings: Reading[], reviews: ReviewEvent[], now: Date) {
  const today = dayKey(now)
  const weekday = (now.getDay() + 6) % 7 // semana começa na segunda
  const from = { today, week: addDays(today, -weekday), month: today.slice(0, 8) + '01' }
  const inRange = (iso: string, start: string) => { const d = dayKey(new Date(iso)); return d >= start && d <= today }
  const minutes = (start: string) => Math.round(study.filter((e) => inRange(e.occurredAt, start)).reduce((s, e) => s + e.activeSeconds, 0) / 60)
  const done = (start: string) => readings.filter((r) => r.status === 'completed' && r.readAt && inRange(r.readAt, start)).length
  const active = new Set([
    ...study.filter((e) => e.activeSeconds >= 30).map((e) => dayKey(new Date(e.occurredAt))),
    ...reviews.map((e) => dayKey(new Date(e.reviewedAt))), ...readings.filter((r) => r.status === 'completed' && r.readAt).map((r) => dayKey(new Date(r.readAt!))),
  ])
  const last28 = Array.from({ length: 28 }, (_, i) => { const day = addDays(today, i - 27); return { day, active: active.has(day) } })
  const days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((label, i) => { const day = addDays(from.week, i); return { day, label, today: day === today, minutes: Math.round(study.filter((e) => dayKey(new Date(e.occurredAt)) === day).reduce((s, e) => s + e.activeSeconds, 0) / 60) } })
  return { days, minutes: { today: minutes(from.today), week: minutes(from.week), month: minutes(from.month) }, completed: { today: done(from.today), week: done(from.week), month: done(from.month) }, last28, activeDays: last28.filter((d) => d.active).length }
}
export const MIN_SAMPLE = 5
export function recallByCategory(reviews: ReviewEvent[], articles: Record<string, Article>) {
  const m = new Map<string, { n: number; recalled: number }>()
  for (const e of reviews) { const c = articles[e.articleId]?.categoryIds[0]; if (!c) continue; const x = m.get(c) ?? { n: 0, recalled: 0 }; x.n++; if (e.rating !== 'again') x.recalled++; m.set(c, x) }
  return [...m].map(([categoryId, x]) => ({ categoryId, ...x, enough: x.n >= MIN_SAMPLE })).sort((a, b) => b.n - a.n)
}
export function diagnosticResults(attempt: Attempt, questions: Question[]) {
  const m = new Map<string, { n: number; correct: number; wrong: number; unsure: number }>()
  for (const ans of attempt.answers) {
    const q = questions.find((k) => k.id === ans.questionId); if (!q) continue
    const x = m.get(q.categoryId) ?? { n: 0, correct: 0, wrong: 0, unsure: 0 }; x.n++
    if (ans.option === -1) x.unsure++; else if (ans.option === q.correctOption) x.correct++; else x.wrong++
    m.set(q.categoryId, x)
  }
  return m
}
