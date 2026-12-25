import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { addDays, dayKey, daysBetween, formatPartial } from '../src/domain/dates.ts'
import { buildQueue, nextInterval, review } from '../src/domain/srs.ts'
import { ActiveTimer } from '../src/domain/timer.ts'
import { buildFeed, surprise } from '../src/domain/recommend.ts'
import { search } from '../src/domain/search.ts'
import { studyStats, diagnosticResults } from '../src/domain/stats.ts'
import { packageSchema, type Article, type CardState, type Reading } from '../src/domain/schema.ts'
import { CATEGORIES, DEFAULT_PRIORITIES } from '../src/domain/taxonomy.ts'

const pack = packageSchema.parse(JSON.parse(readFileSync('public/content/2026-12-25-inicial.json', 'utf8')))
const real: Article[] = pack.articles.map(({ body: _b, cards: _c, ...m }) => ({ ...m, packageFile: 'x.json' }))
const card = (p: Partial<CardState> = {}): CardState => ({ cardId: 'c', articleId: 'a', state: 'new', dueDay: '2026-12-25', intervalDays: 0, addedAt: '2026-12-25T10:00:00.000Z', updatedAt: '2026-12-25T10:00:00.000Z', ...p })
const read = (id: string, p: Partial<Reading>): Reading => ({ articleId: id, status: 'unread', known: false, saved: false, updatedAt: '2026-12-25T10:00:00.000Z', ...p })
/** Acervo artificial grande, para conferir a mistura quando há variedade. */
const big: Article[] = CATEGORIES.flatMap((c) => Array.from({ length: 12 }, (_, i) => ({ ...real[0], id: `${c.id}-${i}`, categoryIds: [c.id], type: (i % 2 ? 'general' : 'current_affairs') as Article['type'] })))

describe('datas', () => {
  it('usa o dia do aparelho, não o UTC', () => { expect(dayKey(new Date(2026, 11, 25, 23, 30))).toBe('2026-12-25'); expect(dayKey(new Date(2026, 11, 26, 0, 10))).toBe('2026-12-26') })
  it('soma dias em virada de ano e ano bissexto', () => { expect(addDays('2026-12-31', 1)).toBe('2027-01-01'); expect(addDays('2028-02-28', 1)).toBe('2028-02-29'); expect(daysBetween('2026-12-25', '2027-01-01')).toBe(7) })
  it('não perde o dia em datas históricas', () => { expect(formatPartial('1822-09-07')).toBe('7 set. 1822'); expect(formatPartial('2026-05-01')).toBe('1º mai. 2026'); expect(formatPartial('1921')).toBe('1921') })
})
describe('revisão espaçada', () => {
  it('cartões novos: 1, 1, 3 e 5 dias', () => { expect((['again', 'hard', 'good', 'easy'] as const).map((r) => nextInterval(card(), r))).toEqual([1, 1, 3, 5]) })
  it('intervalos seguintes: 1 dia, 1,2×, 2× e 3×', () => { expect((['again', 'hard', 'good', 'easy'] as const).map((r) => nextInterval(card({ state: 'review', intervalDays: 10 }), r))).toEqual([1, 12, 20, 30]) })
  it('"Difícil" avança em vez de ficar preso em 1 dia', () => { expect(nextInterval(card({ state: 'learning', intervalDays: 1 }), 'hard')).toBe(2) })
  it('limita a 180 dias', () => { expect(nextInterval(card({ state: 'review', intervalDays: 100 }), 'easy')).toBe(180) })
  it('vencimento segue o dia local, mesmo perto da meia-noite', () => { const r = review(card(), 'good', new Date(2026, 11, 30, 23, 59), 'e'); expect(r.state.dueDay).toBe('2027-01-02'); expect(r.event).toMatchObject({ wasNew: true, oldDueDay: '2026-12-25', newDueDay: '2027-01-02' }) })
  it('vencidos primeiro, novos até o limite do dia', () => {
    const states = [card({ cardId: 'n1' }), card({ cardId: 'n2' }), card({ cardId: 'n3' }), card({ cardId: 'v2', state: 'review', dueDay: '2026-12-24' }), card({ cardId: 'v1', state: 'learning', dueDay: '2026-12-20' }), card({ cardId: 'f', state: 'review', dueDay: '2026-12-26' })]
    const usado = review(card({ cardId: 'x' }), 'good', new Date(2026, 11, 25, 9), 'e').event; const q = buildQueue(states, [usado], '2026-12-25', 3)
    expect(q.due.map((c) => c.cardId)).toEqual(['v1', 'v2']); expect(q.fresh.map((c) => c.cardId)).toEqual(['n1', 'n2']); expect(q.waiting).toBe(1)
  })
})
describe('tempo ativo', () => {
  it('não conta segundo plano', () => { const t = new ActiveTimer(0); t.activity(10_000); t.hide(20_000); t.show(500_000); expect(t.seconds(510_000)).toBe(30) })
  it('para 60 s depois da última interação', () => { const t = new ActiveTimer(0); expect(t.seconds(300_000)).toBe(60); t.activity(400_000); expect(t.seconds(410_000)).toBe(70) })
  it('não conta se abriu oculto', () => { const t = new ActiveTimer(0, false); t.activity(5_000); expect(t.seconds(50_000)).toBe(0) })
})
describe('recomendações', () => {
  const prefs = { priorityCategoryIds: DEFAULT_PRIORITIES }
  it('mistura 50/50 e 60/30/10 quando há variedade', () => { const f = buildFeed(big, {}, prefs, '2026-12-25'); expect(f.counts).toEqual({ current: 10, priority: 6, other: 3, discovery: 1 }); expect(f.notes).toEqual([]); expect(new Set(f.items.map((a) => a.id)).size).toBe(20) })
  it('declara a limitação do acervo inicial', () => { const f = buildFeed(real, {}, prefs, '2026-12-25'); expect(f.counts.current).toBe(8); expect(f.notes.length).toBeGreaterThan(0) })
  it('mudar prioridades muda o feed sem esconder temas', () => {
    const a = buildFeed(big, {}, prefs, 'd'); const b = buildFeed(big, {}, { priorityCategoryIds: ['musica'] }, 'd'); expect(b.items.map((x) => x.id)).not.toEqual(a.items.map((x) => x.id))
    expect(buildFeed(real, {}, { priorityCategoryIds: ['musica'] }, 'd', 99).items).toHaveLength(24)
  })
  it('lidos e conhecidos saem; feedback negativo não bloqueia', () => {
    const id = real[0].id; expect(buildFeed(real, { [id]: read(id, { status: 'completed' }) }, prefs, 'd', 99).items.some((a) => a.id === id)).toBe(false); expect(buildFeed(real, { [id]: read(id, { known: true }) }, prefs, 'd', 99).items.some((a) => a.id === id)).toBe(false)
    const no = Object.fromEntries(real.map((a) => [a.id, read(a.id, { feedback: 'not_interesting' })])); expect(buildFeed(real, no, prefs, 'd', 99).items).toHaveLength(24)
  })
  it('funciona vazio', () => { expect(buildFeed([], {}, prefs, 'd').items).toEqual([]) })
  it('Me surpreenda evita recentes e prefere categorias pouco lidas', () => {
    const rec: string[] = []; for (let i = 0; i < 8; i++) { const a = surprise(real, {}, rec, () => 0.5)!; expect(rec).not.toContain(a.id); rec.push(a.id) }
    const reads = Object.fromEntries(big.filter((a) => a.categoryIds[0] !== 'filosofia').slice(0, 300).filter((a) => a.id.endsWith('-0')).map((a) => [a.id, read(a.id, { status: 'completed' })])); expect(surprise(big, reads, [], () => 0)!.categoryIds[0]).toBe('filosofia')
  })
})
describe('pesquisa', () => {
  it('ignora acentos e maiúsculas', () => { expect(search(real, 'HABITOS')[0].id).toBe('habitos-atomicos'); expect(search(real, 'inflacao').map((a) => a.id)).toContain('plano-real') })
  it('exige todas as palavras e não inventa resultado', () => { expect(search(real, 'bossa nova')[0].id).toBe('chega-de-saudade'); expect(search(real, 'fotossíntese')).toEqual([]) })
  it('aceita símbolos sem quebrar', () => { expect(search(real, '(*[')).toEqual([]) })
})
describe('indicadores', () => {
  it('conta cada artigo uma vez e soma minutos por período', () => {
    const now = new Date(2026, 11, 25, 12); const at = (d: number) => new Date(2026, 11, d, 9).toISOString()
    const s = studyStats([{ id: '1', type: 'reading', occurredAt: at(25), activeSeconds: 120 }, { id: '2', type: 'review', occurredAt: at(21), activeSeconds: 60 }, { id: '3', type: 'reading', occurredAt: at(2), activeSeconds: 600 }], [read('a', { status: 'completed', readAt: at(25) })], [], now)
    expect(s.minutes).toEqual({ today: 2, week: 3, month: 13 }); expect(s.completed).toEqual({ today: 1, week: 1, month: 1 }); expect(s.activeDays).toBe(3)
  })
  it('diagnóstico separa acerto, erro e "não sei"', () => { const [a, b] = pack.questions; const r = diagnosticResults({ id: 't', startedAt: '2026-12-25T10:00:00Z', answers: [{ questionId: a.id, option: a.correctOption }, { questionId: b.id, option: -1 }] }, pack.questions); expect(r.get('historia')).toEqual({ n: 2, correct: 1, wrong: 0, unsure: 1 }) })
})
describe('conteúdo inicial', () => {
  it('tem 24 artigos, todas as categorias e 15 perguntas', () => { expect(real).toHaveLength(24); expect(new Set(real.map((a) => a.categoryIds[0])).size).toBe(CATEGORIES.length); expect(pack.questions).toHaveLength(15) })
  it('todo artigo tem fonte com data de consulta e 1 a 3 cartões', () => { for (const a of pack.articles) { expect(a.sources.every((s) => s.consultedAt && s.url.startsWith('https://'))).toBe(true); expect(a.cards.length).toBeGreaterThanOrEqual(1); expect(a.cards.length).toBeLessThanOrEqual(3) } })
  it('só diz "fonte primária" quando há uma', () => { for (const a of pack.articles) if (a.verificationStatus === 'primaria') expect(a.sources.some((s) => s.type === 'primaria' || s.type === 'estudo'), a.id).toBe(true) })
})
