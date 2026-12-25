import { useMemo, useState } from 'react'
import { BookOpen, Layers, RefreshCw, Search, Shuffle } from 'lucide-react'
import { store, useHarvey } from '../data/store.ts'
import { buildFeed } from '../domain/recommend.ts'
import { buildQueue } from '../domain/srs.ts'
import { dayKey } from '../domain/dates.ts'
import { CATEGORIES } from '../domain/taxonomy.ts'
import { Empty, Filters, Lead, Row, Story, SyncLine } from './common.tsx'
import { go } from './router.ts'

type Kind = 'all' | 'current_affairs' | 'general'
let kept: { kind: Kind; cat: string } = { kind: 'all', cat: '' } // filtros sobrevivem à ida e volta do artigo
export function Hoje() {
  const s = useHarvey(); const [f, setF] = useState(kept); const set = (p: Partial<typeof kept>) => { kept = { ...f, ...p }; setF(kept) }
  const [none, setNone] = useState(false)
  const today = dayKey(new Date()); const all = useMemo(() => Object.values(s.articles), [s.articles])
  const filtered = f.kind !== 'all' || f.cat !== ''
  const pool = useMemo(() => all.filter((a) => (f.kind === 'all' || a.type === f.kind) && (!f.cat || a.categoryIds.includes(f.cat))), [all, f])
  const feed = useMemo(() => buildFeed(pool, s.readings, s.prefs, today, filtered ? pool.length : undefined), [pool, s.readings, s.prefs, today, filtered])
  const q = buildQueue(Object.values(s.cardStates), s.reviewEvents, today, s.prefs.newCardsPerDay); const cards = q.due.length + q.fresh.length
  const going = all.filter((a) => s.readings[a.id]?.status === 'reading').sort((a, b) => s.readings[b.id].updatedAt.localeCompare(s.readings[a.id].updatedAt))[0]
  const cats = CATEGORIES.filter((c) => all.some((a) => a.categoryIds.includes(c.id)))
  const [lead, ...rest] = feed.items; const loading = s.sync.status === 'loading'
  const next = <ul className="rows after-lead">
    {going && going.id !== lead?.id && <Row icon={BookOpen} label={<><small>Continuar lendo</small>{going.title}</>} href={`#/artigo/${going.id}`} />}
    {cards > 0 && <Row icon={Layers} label="Revisão de hoje" note={`${cards} ${cards === 1 ? 'cartão' : 'cartões'}`} href="#/revisar" />}
    <Row icon={Shuffle} label={none ? 'Você já leu tudo por aqui' : 'Me surpreenda'} onClick={() => { const a = store.surprise(); if (a) go(`/artigo/${a.id}`); else setNone(true) }} />
  </ul>
  return <main className="page">
    <header className="top"><h1 className="wordmark">harvey.</h1><span className="bar-actions"><time dateTime={today}>{new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}</time>
      <button className="icon" aria-label="Atualizar" disabled={loading} onClick={() => void store.sync(true)}><RefreshCw aria-hidden /></button><a className="icon" aria-label="Buscar" href="#/explorar"><Search aria-hidden /></a></span></header>
    <SyncLine s={s.sync} what="O conteúdo" />
    {all.length > 0 && <>
      <div className="filterbar"><Filters label="Tipo de conteúdo" value={f.kind} onChange={(kind) => set({ kind })} options={[['all', 'Tudo'], ['current_affairs', 'Atualidades'], ['general', 'Gerais']]} />
        <select className="bare" aria-label="Categoria" value={f.cat} onChange={(e) => set({ cat: e.target.value })}><option value="">Categoria</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
      {lead ? <section className="tight" aria-label="Leituras"><Lead a={lead} eager />{rest.slice(0, 4).map((a) => <Story key={a.id} a={a} />)}{next}{rest.slice(4).map((a) => <Story key={a.id} a={a} />)}</section>
        : <><Empty title={filtered ? 'Nada novo com esse filtro' : 'Você leu tudo o que há por aqui'}><p>{filtered ? 'Os artigos lidos continuam na biblioteca.' : 'Novos artigos chegam em pacotes. Enquanto isso, dá para revisar ou reler.'}</p><a className="button quiet" href="#/lista/estado/todos">Abrir a biblioteca</a></Empty>{next}</>}
      {!filtered && lead && feed.notes.length > 0 && <p className="note">A mistura ideal é metade atualidades, metade conhecimentos gerais. Hoje o acervo não permite: {feed.notes.join('; ')}.</p>}
    </>}
    {!all.length && !loading && <Empty title="Ainda não há artigos aqui"><p>O primeiro carregamento precisa de internet. Depois, você lê sem conexão.</p><button className="button" onClick={() => void store.sync(true)}>Carregar artigos</button></Empty>}
  </main>
}
