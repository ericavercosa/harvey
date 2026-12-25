import { useMemo, useState } from 'react'
import { store, useHarvey } from '../data/store.ts'
import { buildQueue, nextDue, nextInterval } from '../domain/srs.ts'
import { dayKey, formatDue } from '../domain/dates.ts'
import type { Rating } from '../domain/schema.ts'
import { BookOpen } from 'lucide-react'
import { categoryName } from '../domain/taxonomy.ts'
import { Empty, Header, Label, useActiveTime } from './common.tsx'

const BUTTONS: [Rating, string][] = [['again', 'Não lembrei'], ['hard', 'Difícil'], ['good', 'Lembrei'], ['easy', 'Fácil']]
export function Revisar() {
  const s = useHarvey(); const today = dayKey(new Date()); const [on, setOn] = useState(false)
  const states = Object.values(s.cardStates).filter((c) => s.cards[c.cardId]); const q = buildQueue(states, s.reviewEvents, today, s.prefs.newCardsPerDay); const total = q.due.length + q.fresh.length; const next = nextDue(states, today)
  const doneToday = s.reviewEvents.filter((e) => dayKey(new Date(e.reviewedAt)) === today)
  if (on) return <Session onEnd={() => setOn(false)} />
  return <main className="page"><Header title="Revisar" />
    {!states.length ? <Empty title="Sua revisão começa com uma leitura"><p>Ao concluir um artigo, os cartões dele entram aqui. Você responde de memória e o Harvey traz cada um de volta no momento certo.</p><a className="button" href="#/hoje">Escolher uma leitura</a></Empty>
      : total ? <section className="start"><p className="big">{total}</p><p>{total === 1 ? 'cartão para hoje' : 'cartões para hoje'}: {q.due.length} {q.due.length === 1 ? 'vencido' : 'vencidos'} e {q.fresh.length} {q.fresh.length === 1 ? 'novo' : 'novos'}.</p><button className="button" onClick={() => { scrollTo(0, 0); setOn(true) }}>{doneToday.length ? 'Continuar revisão' : 'Começar revisão'}</button></section>
        : <Empty title="Tudo revisado por hoje"><p>{next ? `O próximo cartão volta ${formatDue(next, today)}.` : 'Conclua uma leitura para receber novos cartões.'}</p></Empty>}
    {q.waiting > 0 && <p className="note">{q.waiting} {q.waiting === 1 ? 'cartão novo espera' : 'cartões novos esperam'} os próximos dias. O limite é de {s.prefs.newCardsPerDay} por dia e pode ser mudado no Perfil.</p>}
    {states.length > 0 && <section><Label>Seus cartões</Label><ul className="plain"><li><span>Novos</span><span>{states.filter((c) => c.state === 'new').length}</span></li><li><span>Em aprendizado</span><span>{states.filter((c) => c.state === 'learning').length}</span></li><li><span>Em revisão, com intervalo de 7 dias ou mais</span><span>{states.filter((c) => c.state === 'review').length}</span></li></ul></section>}
  </main>
}
function Session({ onEnd }: { onEnd: () => void }) {
  const s = useHarvey(); useActiveTime('review'); const today = dayKey(new Date())
  // A fila é fixada no início: avaliar um cartão não embaralha os seguintes.
  const queue = useMemo(() => { const q = buildQueue(Object.values(store.state.cardStates).filter((c) => store.state.cards[c.cardId]), store.state.reviewEvents, today, store.state.prefs.newCardsPerDay); return [...q.due, ...q.fresh].map((c) => c.cardId) }, [today])
  const [i, setI] = useState(0); const [shown, setShown] = useState(false); const [tally, setTally] = useState<Record<Rating, number>>({ again: 0, hard: 0, good: 0, easy: 0 })
  const id = queue[i]; const c = id ? s.cards[id] : undefined; const st = id ? s.cardStates[id] : undefined
  if (!c || !st) { const n = Object.values(tally).reduce((a, b) => a + b, 0)
    return <main className="page"><Header title="Sessão concluída" /><ul className="plain">{BUTTONS.map(([k, t]) => <li key={k}><span>{t}</span><span>{tally[k]}</span></li>)}</ul><p className="note">Você avaliou {n} {n === 1 ? 'cartão' : 'cartões'}. É a sua percepção do que lembrou, não uma prova de conhecimento.</p><button className="button" onClick={onEnd}>Encerrar</button></main> }
  const a = s.articles[c.articleId]
  const n = i + 1
  return <main className="page session"><Header title="Revisar"><button className="link" onClick={onEnd}>Parar por aqui</button></Header>
    <p className="meta">Cartão {n} de {queue.length}</p><div className="progress" role="progressbar" aria-label="Progresso da sessão" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={i}><i style={{ width: `${(n / queue.length) * 100}%` }} /></div>
    {st.needsCheck && <p className="note correction"><strong>O artigo de origem foi corrigido.</strong> Confira a resposta com atenção.</p>}
    <div className="card" key={id}>{a && <p className="kicker">{categoryName(a.categoryIds[0])}</p>}<h2 className="question">{c.question}</h2>
      {shown ? <div className="answer" role="status"><p className="answer-label">Resposta</p><p>{c.answer}</p>{a && <a href={`#/artigo/${a.id}`}><BookOpen aria-hidden />Ver artigo</a>}</div> : <><p className="note">Tente responder antes de olhar.</p><button className="button" onClick={() => setShown(true)}>Mostrar resposta</button></>}</div>
    {shown && <div className="rate" role="group" aria-label="Como foi lembrar?">{BUTTONS.map(([k, t]) => <button key={k} onClick={() => { void store.rate(id, k); setTally({ ...tally, [k]: tally[k] + 1 }); setShown(false); setI(i + 1) }}><strong>{t}</strong><span>{nextInterval(st, k)} {nextInterval(st, k) === 1 ? 'dia' : 'dias'}</span></button>)}</div>}
  </main>
}
