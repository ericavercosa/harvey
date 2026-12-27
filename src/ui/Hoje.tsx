import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { BookOpen, Bookmark, ChevronDown, Layers, RefreshCw, Search } from 'lucide-react'
import { store, uid, useHarvey } from '../data/store.ts'
import { buildFeed } from '../domain/recommend.ts'
import { buildPulse, type Slide } from '../domain/pulse.ts'
import { buildQueue } from '../domain/srs.ts'
import { dayKey, formatInstant, formatPartial } from '../domain/dates.ts'
import { formatMoney, formatPct, formatPoints, type PriceIndex, type Quote } from '../domain/market.ts'
import { categoryName } from '../domain/taxonomy.ts'
import { Empty, Meta, Photo, Row } from './common.tsx'

const AWAY = 30 * 60_000 // depois de meia hora fora, o app reabre no painel
const NEAR = 3
let kept: { slides: Slide[]; at: number; sig: string } = { slides: [], at: 0, sig: '' } // sobrevive à ida e volta de um artigo

const when = (at: string) => { const [d, t] = at.split('T'); return `${formatPartial(d).replace(/ \d{4}$/, '')}, ${t.replace(':', 'h')}` }
function Price({ name, q, format }: { name: string; q?: Quote; format: (v: number) => string }) {
  return <div className="price"><dt>{name}</dt><dd>{q ? <><strong>{format(q.value)}</strong><span className="meta">{q.change !== null && <><b>{formatPct(q.change, true)}</b><span className="sr"> em relação ao fechamento anterior</span> · </>}{when(q.at)}</span></> : <span className="meta">Sem dado ainda</span>}</dd></div>
}
const Inflation = ({ name, i }: { name: string; i?: PriceIndex }) => <tr><th scope="row">{name}<span className="meta">{i ? formatPartial(i.ref) : 'Sem dado ainda'}</span></th><td>{i ? formatPct(i.month) : '–'}</td><td>{i ? formatPct(i.year) : '–'}</td></tr>

function Panel({ next }: { next?: ReactNode }) {
  const s = useHarvey(); const m = s.market; const today = dayKey(new Date()); const busy = s.marketSync.status === 'loading' || s.sync.status === 'loading'; const bad = s.marketSync.status === 'error' || s.marketSync.status === 'offline'
  const q = buildQueue(Object.values(s.cardStates), s.reviewEvents, today, s.prefs.newCardsPerDay); const cards = q.due.length + q.fresh.length
  const going = Object.values(s.articles).filter((a) => s.readings[a.id]?.status === 'reading').sort((a, b) => s.readings[b.id].updatedAt.localeCompare(s.readings[a.id].updatedAt))[0]
  return <>
    <header className="top"><h1 className="wordmark">harvey.</h1><span className="bar-actions"><time dateTime={today}>{new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</time>
      <button className="icon" aria-label="Atualizar" disabled={busy} onClick={() => void store.sync(true)}><RefreshCw aria-hidden /></button><a className="icon" aria-label="Buscar" href="#/explorar"><Search aria-hidden /></a></span></header>
    <section className="market" aria-label="Painel econômico">
      <dl className="prices"><Price name="Dólar" q={m.usd} format={formatMoney} /><Price name="Euro" q={m.eur} format={formatMoney} /><Price name="Ibovespa" q={m.ibov} format={formatPoints} /></dl>
      <table className="stats"><thead><tr><th><span className="sr">Índice</span></th><th scope="col">No mês</th><th scope="col">12 meses</th></tr></thead><tbody><Inflation name="IPCA" i={m.ipca} /><Inflation name="INCC-M" i={m.incc} /></tbody></table>
      <p className="note" role="status">{busy ? 'Atualizando…' : bad ? `Parte dos dados não atualizou${s.marketSync.lastSuccessAt ? `. Último acesso: ${formatInstant(s.marketSync.lastSuccessAt)}` : ''}.` : 'Câmbio PTAX de venda e índices: Banco Central. Ibovespa: B3, com atraso.'}</p>
    </section>
    <ul className="rows">{going && <Row icon={BookOpen} label={<><small>Continuar lendo</small>{going.title}</>} href={`#/artigo/${going.id}`} />}
      {cards > 0 && <Row icon={Layers} label="Revisão de hoje" note={`${cards} ${cards === 1 ? 'cartão' : 'cartões'}`} href="#/revisar" />}</ul>
    {next}
  </>
}
const From = ({ id }: { id: string }) => { const a = useHarvey().articles[id]; return a ? <a className="button quiet" href={`#/artigo/${id}`}>Ler: {a.title}</a> : null }
function Question({ s }: { s: Extract<Slide, { kind: 'question' }> }) {
  const [open, setOpen] = useState(false)
  return <><p className="kicker">Você sabe?</p><h2>{s.question}</h2><div aria-live="polite">{open && <p className="reveal">{s.answer}</p>}</div>{open ? <From id={s.articleId} /> : <button className="button" onClick={() => setOpen(true)}>Ver resposta</button>}</>
}
function Content({ s }: { s: Slide }) {
  const saved = useHarvey().readings[s.kind === 'article' ? s.article.id : '']?.saved
  switch (s.kind) {
    case 'article': { const a = s.article; return <><a className="open" href={`#/artigo/${a.id}`}><Photo a={a} eager /><p className="kicker">{categoryName(a.categoryIds[0])}{a.isExample && ' · exemplo'}</p><h2>{a.title}</h2><p className="deck">{a.summary}</p><Meta a={a} /></a>
      <div className="slide-actions"><a className="button" href={`#/artigo/${a.id}`}>Ler artigo</a><button className="icon" aria-label="Salvar" aria-pressed={!!saved} onClick={() => void store.updateReading(a.id, { saved: !saved })}><Bookmark aria-hidden fill={saved ? 'currentColor' : 'none'} /></button></div></> }
    case 'question': return <Question s={s} />
    case 'term': return <><p className="kicker">Em poucas palavras</p><h2>{s.term}</h2><p className="reveal">{s.definition}</p><From id={s.articleId} /></>
    case 'date': return <><p className="kicker">Uma data</p><p className="big-date">{s.label}</p><h2>{s.description}</h2><From id={s.articleId} /></>
    case 'hook': return <><p className="kicker">Para puxar conversa</p><p className="quote">{s.text}</p><From id={s.articleId} /></>
    case 'news': return <><p className="kicker">Manchete{s.item.categoryId && ` · ${categoryName(s.item.categoryId)}`}</p><h2>{s.item.title}</h2><p className="meta">{s.item.source} · {formatInstant(s.item.publishedAt)}</p><a className="button quiet" href={s.item.url} target="_blank" rel="noopener noreferrer">Abrir na fonte</a></>
    case 'trend': return <><p className="kicker">Em alta na Wikipédia</p><h2>{s.item.title}</h2><p className="reveal">{s.item.ratio.toLocaleString('pt-BR')} vezes a leitura habitual em {formatPartial(s.date)}.</p><a className="button quiet" href={s.item.url} target="_blank" rel="noopener noreferrer">Ver do que se trata</a></>
  }
}

export function Hoje() {
  const s = useHarvey(); const box = useRef<HTMLElement>(null); const [slides, setSlides] = useState(kept.slides); const [at, setAt] = useState(kept.at)
  const articles = Object.keys(s.articles).length; const loading = s.sync.status === 'loading'
  const jump = (i: number, smooth = true) => { const el = box.current; if (el) el.scrollTo({ top: (el.children[i] as HTMLElement | undefined)?.offsetTop ?? 0, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' }) }
  const shuffle = async () => {
    const st = store.state; const seed = uid(); const all = Object.values(st.articles); const today = dayKey(new Date())
    const fresh = buildFeed(all, st.readings, st.prefs, seed, all.length).items; const bodies = await store.bodies()
    kept = { ...kept, slides: buildPulse({ articles: fresh, cards: Object.values(st.cards), bodies: bodies.filter((b) => st.articles[b.articleId]), radar: st.radar, seed }), sig: `${all.length}|${st.radar?.generatedAt}|${today}` }
    setSlides(kept.slides)
  }
  // Conteúdo novo só reorganiza o feed enquanto a leitora está no painel; nunca troca o cartão que ela está vendo.
  const sig = `${articles}|${s.radar?.generatedAt}|${dayKey(new Date())}`
  useEffect(() => { if (sig !== kept.sig && (at === 0 || !kept.slides.length) && (articles || s.radar)) { kept.sig = sig; void shuffle() } }, [sig, at])
  useLayoutEffect(() => { jump(kept.at, false) }, [])
  useEffect(() => {
    let left = 0
    const vis = () => { if (document.visibilityState === 'hidden') left = Date.now(); else if (left && Date.now() - left > AWAY) { jump(0, false); void shuffle() } }
    document.addEventListener('visibilitychange', vis); return () => document.removeEventListener('visibilitychange', vis)
  }, [])
  const scroll = () => { const el = box.current!; const i = Math.round(el.scrollTop / el.clientHeight); if (i !== kept.at) { kept.at = i; setAt(i) } }
  const key = (e: KeyboardEvent) => { const d = ({ ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 } as Record<string, number>)[e.key]; if (d) { e.preventDefault(); jump(Math.max(0, kept.at + d)) } }
  const Next = ({ i, label }: { i: number; label?: string }) => <button className={label ? 'next first' : 'next'} aria-label={label ? undefined : 'Próximo'} onClick={() => jump(i + 1)}>{label}<ChevronDown aria-hidden /></button>
  return <main className="pulse" ref={box} tabIndex={0} aria-label="Feed" onScroll={scroll} onKeyDown={key}>
    <section className="slide panel"><Panel next={slides.length ? <Next i={0} label="Deslize para o próximo" /> : !loading && !articles ? <Empty title="Ainda não há artigos aqui"><p>O primeiro carregamento precisa de internet. Depois, você lê sem conexão.</p><button className="button" onClick={() => void store.sync(true)}>Carregar artigos</button></Empty> : null} /></section>
    {slides.map((x, n) => { const i = n + 1; const near = Math.abs(i - at) <= NEAR; return <section key={x.key} className={`slide is-${x.kind}`} aria-hidden={!near || undefined}>{near && <><div className="slide-body"><Content s={x} /></div><Next i={i} /></>}</section> })}
    {slides.length > 0 && <section className="slide end"><div className="slide-body"><h2>Você passou por tudo o que há hoje</h2><p className="reveal">Novas manchetes chegam todo dia, e novos artigos, em pacotes semanais.</p><button className="button" onClick={() => { jump(0, false); void shuffle() }}>Embaralhar e recomeçar</button></div></section>}
  </main>
}
