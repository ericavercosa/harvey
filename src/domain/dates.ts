const pad = (n: number) => String(n).padStart(2, '0')
/** Dia no fuso do aparelho, AAAA-MM-DD. */
export const dayKey = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
/** Soma dias de calendário (imune a horário de verão). */
export function addDays(day: string, n: number) {
  const [y, m, d] = day.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d + n, 12))
}
export const daysBetween = (a: string, b: string) => {
  const t = (s: string) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) }
  return Math.round((t(b) - t(a)) / 86_400_000)
}
const MONTHS = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.']
/** Aceita AAAA, AAAA-MM ou AAAA-MM-DD, sem deslocar o dia pelo fuso. */
export function formatPartial(s: string) {
  const [y, m, d] = s.split('-').map(Number)
  if (d) return `${d === 1 ? '1º' : d} ${MONTHS[m - 1]} ${y}`
  return m ? `${MONTHS[m - 1]} ${y}` : String(y)
}
export function formatInstant(iso: string, now = new Date()) {
  const d = new Date(iso); const time = `${pad(d.getHours())}h${pad(d.getMinutes())}`
  const diff = daysBetween(dayKey(d), dayKey(now))
  if (diff === 0) return `hoje, ${time}`
  if (diff === 1) return `ontem, ${time}`
  return `${formatPartial(dayKey(d))}, ${time}`
}
export function formatDue(day: string, today: string) {
  const n = daysBetween(today, day)
  return n <= 0 ? 'hoje' : n === 1 ? 'amanhã' : `em ${n} dias`
}
