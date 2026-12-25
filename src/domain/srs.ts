import { addDays, dayKey } from './dates.ts'
import type { CardState, Rating, ReviewEvent } from './schema.ts'

export const MAX_INTERVAL = 180
const FIRST: Record<Rating, number> = { again: 1, hard: 1, good: 3, easy: 5 }
const FACTOR = { hard: 1.2, good: 2, easy: 3 }

/** Arredonda para cima: com 1 dia × 1,2 o cartão ficaria preso em 1 dia para sempre. */
export function nextInterval(state: Pick<CardState, 'state' | 'intervalDays'>, rating: Rating) {
  if (state.state === 'new') return FIRST[rating]
  if (rating === 'again') return 1
  const raw = Math.ceil(Number((Math.max(1, state.intervalDays) * FACTOR[rating]).toFixed(6)))
  return Math.min(MAX_INTERVAL, Math.max(1, raw))
}

export function review(state: CardState, rating: Rating, now: Date, id: string): { state: CardState; event: ReviewEvent } {
  const intervalDays = nextInterval(state, rating)
  const dueDay = addDays(dayKey(now), intervalDays)
  const iso = now.toISOString()
  return {
    state: { ...state, state: intervalDays >= 7 ? 'review' : 'learning', intervalDays, dueDay, lastReviewedAt: iso, updatedAt: iso, needsCheck: false },
    event: { id, cardId: state.cardId, articleId: state.articleId, rating, reviewedAt: iso, wasNew: state.state === 'new', oldDueDay: state.dueDay, newDueDay: dueDay, intervalDays },
  }
}

/** Vencidos primeiro (mais atrasados antes), depois novos até o limite diário. */
export function buildQueue(states: CardState[], events: ReviewEvent[], today: string, newPerDay: number) {
  const due = states.filter((s) => s.state !== 'new' && s.dueDay <= today).sort((a, b) => a.dueDay.localeCompare(b.dueDay) || a.cardId.localeCompare(b.cardId))
  const usedToday = new Set(events.filter((e) => e.wasNew && dayKey(new Date(e.reviewedAt)) === today).map((e) => e.cardId)).size
  const fresh = states.filter((s) => s.state === 'new').sort((a, b) => a.addedAt.localeCompare(b.addedAt) || a.cardId.localeCompare(b.cardId))
  return { due, fresh: fresh.slice(0, Math.max(0, newPerDay - usedToday)), waiting: Math.max(0, fresh.length - Math.max(0, newPerDay - usedToday)) }
}
export const nextDue = (states: CardState[], today: string) => states.filter((s) => s.state !== 'new' && s.dueDay > today).map((s) => s.dueDay).sort()[0]
