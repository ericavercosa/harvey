import { useState } from 'react'
import { store, uid, useHarvey } from '../data/store.ts'
import { CATEGORIES, categoryName } from '../domain/taxonomy.ts'
import { diagnosticResults } from '../domain/stats.ts'
import type { Attempt } from '../domain/schema.ts'
import { Empty, Header } from './common.tsx'
import { go } from './router.ts'

export function Interests() {
  const { prefs } = useHarvey(); const set = new Set(prefs.priorityCategoryIds)
  return <div className="topics" role="group" aria-label="Temas prioritários">{CATEGORIES.map((c) => <button key={c.id} aria-pressed={set.has(c.id)} onClick={() => void store.setPrefs({ priorityCategoryIds: set.has(c.id) ? prefs.priorityCategoryIds.filter((x) => x !== c.id) : [...prefs.priorityCategoryIds, c.id] })}>{c.name}</button>)}</div>
}
export function Onboarding() {
  const s = useHarvey(); const [step, setStep] = useState(0); const next = () => { setStep(step + 1); scrollTo(0, 0) }
  const finish = (to: string) => { void store.setPrefs({ onboardingCompleted: true }); go(to) }
  return <main className="page intro">
    <p className="meta step">Etapa {step + 1} de 3</p>
    {step === 0 && <><h1 className="wordmark">harvey.</h1><p className="standfirst">Entender o que acontece, lembrar do que importa e ter sobre o que conversar.</p><p>São leituras curtas, com fontes, e uma revisão que traz de volta o que você aprendeu. De 20 a 30 minutos por dia bastam, na hora que quiser.</p><p className="note">Seu progresso fica só neste aparelho. Faça backup de vez em quando, no Perfil.</p><button className="button" onClick={next}>Começar</button></>}
    {step === 1 && <><h1>O que interessa mais a você?</h1><p>Esses temas aparecem com mais frequência. Os outros continuam por perto.</p><Interests /><button className="button" onClick={next}>Continuar</button></>}
    {step === 2 && <><h1>Quer medir seu ponto de partida?</h1><p>São {Object.keys(s.questions).length || 15} perguntas curtas sobre vários assuntos. “Não sei” é uma resposta válida, e você pode parar e voltar depois.</p><p className="note">É uma amostra de familiaridade. Não mede inteligência nem muda suas prioridades.</p>
      <button className="button" disabled={!Object.keys(s.questions).length} onClick={() => finish('/diagnostico')}>Responder agora</button>{!Object.keys(s.questions).length && <p className="note">As perguntas chegam com o primeiro carregamento, que precisa de internet.</p>}<button className="button quiet" onClick={() => finish('/hoje')}>Ir direto para as leituras</button></>}
  </main>
}
export function Diagnostico() {
  const s = useHarvey(); const list = Object.values(s.attempts).sort((a, b) => b.startedAt.localeCompare(a.startedAt)); const questions = Object.values(s.questions)
  const [review, setReview] = useState(false); const [picked, setPicked] = useState<number | null>(null)
  const open = list.find((a) => !a.completedAt); const last = list.find((a) => a.completedAt)
  const start = () => { setReview(false); void store.saveAttempt({ id: uid(), startedAt: new Date().toISOString(), answers: [] }) }
  if (!questions.length) return <main className="page"><Empty title="As perguntas ainda não chegaram"><p>Elas vêm com o primeiro carregamento, que precisa de internet.</p><a className="button" href="#/hoje">Voltar</a></Empty></main>
  if (open && !review) {
    const q = questions.find((x) => !open.answers.some((a) => a.questionId === x.id)); const n = open.answers.length + 1
    if (q) {
      const next = () => { const answers = [...open.answers, { questionId: q.id, option: picked! }]; const end = answers.length >= questions.length; void store.saveAttempt({ ...open, answers, completedAt: end ? new Date().toISOString() : undefined }); setPicked(null); scrollTo(0, 0) }
      return <main className="page quiz"><div className="split"><p className="meta">Pergunta {n} de {questions.length}</p><button className="link" onClick={() => go('/hoje')}>Continuar depois</button></div><div className="progress" aria-hidden="true"><i style={{ width: `${(n / questions.length) * 100}%` }} /></div><p className="kicker">{categoryName(q.categoryId)}</p><h1>{q.prompt}</h1>
        <div className="options">{[...q.options.map((t, i) => [i, t] as const), [-1, 'Não sei'] as const].map(([i, t]) => <button key={i} disabled={picked !== null} data-right={picked !== null && i === q.correctOption ? '' : undefined} aria-pressed={picked === i} onClick={() => setPicked(i)}>{t}{picked !== null && i === q.correctOption && <span> (certa)</span>}</button>)}</div>
        {picked !== null && <div role="status"><p><strong>{picked === q.correctOption ? 'Certo.' : picked === -1 ? 'Agora você sabe.' : 'Não foi desta vez.'}</strong> {q.explanation}</p><button className="button" onClick={next}>{n === questions.length ? 'Ver resultado' : 'Próxima'}</button></div>}</main>
    }
  }
  if (last) return <Results a={last} again={start} />
  return <main className="page"><Header title="Diagnóstico inicial" up="/hoje" /><p>São {questions.length} perguntas curtas. Você pode responder “não sei” e continuar depois.</p><button className="button" onClick={start}>Começar</button><a className="button quiet" href="#/hoje">Agora não</a></main>
}
function Results({ a, again }: { a: Attempt; again: () => void }) {
  const s = useHarvey(); const r = diagnosticResults(a, Object.values(s.questions)); const t = [...r.values()].reduce((x, y) => ({ c: x.c + y.correct, w: x.w + y.wrong, u: x.u + y.unsure }), { c: 0, w: 0, u: 0 })
  return <main className="page"><Header title="Seu ponto de partida" up="/perfil" /><p className="standfirst">{t.c} {t.c === 1 ? 'certa' : 'certas'}, {t.w} {t.w === 1 ? 'errada' : 'erradas'} e {t.u} “não sei”.</p><p className="note">São uma ou duas perguntas por área, uma amostra pequena demais para concluir algo sobre o seu conhecimento. Use como convite, não como nota.</p>
    <ul className="plain">{CATEGORIES.map((c) => { const x = r.get(c.id); return <li key={c.id}><span>{c.name}</span><span>{x ? `${x.correct} de ${x.n}` : 'dados insuficientes'}</span></li> })}</ul><a className="button" href="#/hoje">Ir para as leituras</a><button className="button quiet" onClick={again}>Refazer</button></main>
}
