import { useEffect, useMemo, useState } from 'react'
import { Bookmark, Check, Download, FolderOpen, Library, Search, X } from 'lucide-react'
import { store, useHarvey } from '../data/store.ts'
import { search } from '../domain/search.ts'
import type { Article, Reading } from '../domain/schema.ts'
import { CATEGORIES, SERIES, categoryName } from '../domain/taxonomy.ts'
import { CATEGORY_ICON, Empty, Filters, Header, Label, Lead, Row, Sheet, Story } from './common.tsx'
import { go } from './router.ts'

type Kind = 'all' | Article['type']; type Status = 'all' | 'unread' | 'completed'
const useLibrary = () => { const { articles } = useHarvey(); return useMemo(() => Object.values(articles).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title)), [articles]) }
const fits = (a: Article, r: Reading | undefined, k: Kind, st: Status) => (k === 'all' || a.type === k) && (st === 'all' || (st === 'completed') === (r?.status === 'completed'))
const keptFilters = new Map<string, { kind: Kind; status: Status }>()
function useFilters(key: string) {
  const [f, setF] = useState(keptFilters.get(key) ?? { kind: 'all' as Kind, status: 'all' as Status }); const set = (p: Partial<typeof f>) => { const n = { ...f, ...p }; keptFilters.set(key, n); setF(n) }
  return [f, <div className="filterbar"><Filters label="Tipo de conteúdo" value={f.kind} onChange={(kind) => set({ kind })} options={[['all', 'Tudo'], ['current_affairs', 'Atualidades'], ['general', 'Gerais']]} />
    <select className="bare" aria-label="Estado de leitura" value={f.status} onChange={(e) => set({ status: e.target.value as Status })}><option value="all">Leitura</option><option value="unread">Não lidos</option><option value="completed">Lidos</option></select></div>] as const
}
let keptQuery = ''
export function Explorar() {
  const s = useHarvey(); const all = useLibrary(); const [q, setQ] = useState(keptQuery); const type = (v: string) => { keptQuery = v; setQ(v) }
  const [more, setMore] = useState(false); const [asked, setAsked] = useState(''); const [f, bar] = useFilters('busca'); const term = q.trim()
  const found = useMemo(() => (term ? search(all, term).filter((a) => fits(a, s.readings[a.id], f.kind, f.status)) : []), [all, term, f, s.readings])
  const count = (c: string) => all.filter((a) => a.categoryIds.includes(c)).length
  const cats = (ids: string[]) => <ul className="rows">{ids.map((c) => <Row key={c} icon={CATEGORY_ICON[c]} label={categoryName(c)} note={count(c)} href={`#/lista/categoria/${c}`} />)}</ul>
  const mine = CATEGORIES.filter((c) => s.prefs.priorityCategoryIds.includes(c.id)).map((c) => c.id); const others = CATEGORIES.filter((c) => !mine.includes(c.id)).map((c) => c.id)
  const last = s.surprises.at(-1); const pick = last ? s.articles[last] : undefined; const fresh = pick && s.readings[pick.id]?.status !== 'completed' && !s.readings[pick.id]?.known ? pick : undefined
  useEffect(() => { if (!fresh && all.length) store.surprise() }, [fresh, all.length])
  const requests = Object.values(s.requests).sort((a, b) => b.createdAt.localeCompare(a.createdAt)); const is = (t: (r: Reading) => boolean) => Object.values(s.readings).filter((r) => s.articles[r.articleId] && t(r)).length
  return <main className="page">
    <Header title="Explorar" />
    <div className="searchbox"><Search aria-hidden /><input type="search" aria-label="Buscar assunto na biblioteca" placeholder="Buscar assunto" value={q} onChange={(e) => type(e.target.value)} enterKeyHint="search" />{q && <button className="icon" aria-label="Limpar busca" onClick={() => type('')}><X aria-hidden /></button>}</div>
    {term ? <section className="tight">{bar}<p className="note" role="status">{found.length} {found.length === 1 ? 'resultado' : 'resultados'}</p>{found.map((a) => <Story key={a.id} a={a} />)}
      {!found.length && <Empty title={`Nada sobre “${term}”`}><p>Guarde o pedido. O Harvey não cria artigos sozinho: os pedidos entram na lista que orienta os próximos pacotes.</p>
        {asked === term ? <p role="status"><strong>Pedido guardado.</strong></p> : <button className="button" onClick={() => { void store.addRequest(term); setAsked(term) }}>Pedir este assunto</button>}</Empty>}</section>
    : <>
      {mine.length > 0 && <section><Label>Seus interesses</Label>{cats(mine)}</section>}
      {fresh && <section className="surprise"><Lead a={fresh} kicker={`Me surpreenda · ${categoryName(fresh.categoryIds[0])}`} /><button className="link" onClick={() => store.surprise()}>Outra sugestão</button></section>}
      <section><Label>{mine.length ? 'Outros temas' : 'Temas'}</Label>{cats(more ? others : others.slice(0, 5))}{!more && others.length > 5 && <button className="link" onClick={() => setMore(true)}>Ver todos os temas</button>}</section>
      <section><Label>Séries</Label><ul className="rows">{Object.entries(SERIES).filter(([k]) => all.some((a) => a.series === k)).map(([k, v]) => <Row key={k} label={v} note={all.filter((a) => a.series === k).length} href={`#/lista/serie/${k}`} />)}</ul></section>
      <section><Label>Sua biblioteca</Label><ul className="rows"><Row icon={Library} label="Todos os artigos" note={all.length} href="#/lista/estado/todos" /><Row icon={Bookmark} label="Salvos" note={is((r) => r.saved)} href="#/lista/estado/salvos" /><Row icon={Check} label="Lidos" note={is((r) => r.status === 'completed')} href="#/lista/estado/lidos" /><Row icon={Download} label="Baixados" note={Object.keys(s.downloaded).length} href="#/lista/estado/baixados" /><Row icon={FolderOpen} label="Coleções" note={Object.keys(s.collections).length} href="#/colecoes" /></ul></section>
      {requests.length > 0 && <section><div className="split"><Label>Assuntos pedidos</Label><button className="link" onClick={() => void share(requests.map((r) => `- ${r.query}`).join('\n'))}>Compartilhar</button></div>
        <ul className="plain">{requests.map((r) => <li key={r.id}><span>{r.query}</span><button className="link" aria-label={`Remover pedido ${r.query}`} onClick={() => void store.deleteRequest(r.id)}>Remover</button></li>)}</ul></section>}
    </>}
  </main>
}
const STATES: Record<string, string> = { todos: 'Todos os artigos', salvos: 'Salvos', lidos: 'Lidos', baixados: 'Baixados' }
export function Lista({ kind, value }: { kind: string; value: string }) {
  const s = useHarvey(); const all = useLibrary(); const [f, bar] = useFilters(`${kind}/${value}`)
  const title = kind === 'categoria' ? CATEGORIES.find((c) => c.id === value)?.name : kind === 'serie' ? SERIES[value] : STATES[value]
  const base = all.filter((a) => { const r = s.readings[a.id]; return kind === 'categoria' ? a.categoryIds.includes(value) : kind === 'serie' ? a.series === value : value === 'salvos' ? r?.saved : value === 'lidos' ? r?.status === 'completed' : value === 'baixados' ? s.downloaded[a.id] : true })
  const list = base.filter((a) => fits(a, s.readings[a.id], f.kind, f.status)); const [lead, ...rest] = kind === 'estado' ? [undefined, ...list] : list
  return <main className="page"><Header title={title ?? 'Lista não encontrada'} up="/explorar" />{base.length > 0 && bar}
    {lead && <Lead a={lead} eager />}{rest.map((a) => a && <Story key={a.id} a={a} />)}{!list.length && <Empty title={base.length ? 'Nada com esses filtros' : 'Nada por aqui ainda'} />}</main>
}
async function share(text: string) { try { if (navigator.share) await navigator.share({ title: 'Assuntos para o Harvey', text }); else { await navigator.clipboard.writeText(text); alert('Lista copiada.') } } catch { /* cancelado */ } }
export function NameSheet({ title, initial = '', onClose, onSave }: { title: string; initial?: string; onClose: () => void; onSave: (t: string) => void }) {
  const [t, setT] = useState(initial)
  return <Sheet title={title} onClose={onClose}><form onSubmit={(e) => { e.preventDefault(); if (t.trim()) { onSave(t); onClose() } }}><label>Nome<input value={t} maxLength={80} onChange={(e) => setT(e.target.value)} autoFocus /></label><button className="button" disabled={!t.trim()}>Salvar</button></form></Sheet>
}
export function CollectionRows() {
  const { collections } = useHarvey(); const [creating, setCreating] = useState(false); const list = Object.values(collections).sort((a, b) => a.title.localeCompare(b.title))
  return <>{list.length ? <ul className="rows">{list.map((c) => <Row key={c.id} icon={FolderOpen} label={c.title} note={c.articleIds.length} href={`#/colecao/${c.id}`} />)}</ul> : <p className="note">Junte artigos por tema, viagem ou pessoa com quem quer conversar.</p>}
    <button className="link" onClick={() => setCreating(true)}>Nova coleção</button>{creating && <NameSheet title="Nova coleção" onClose={() => setCreating(false)} onSave={(t) => void store.createCollection(t)} />}</>
}
export const Colecoes = () => <main className="page"><Header title="Coleções" up="/explorar" /><CollectionRows /></main>
export function Colecao({ id }: { id: string }) {
  const s = useHarvey(); const c = s.collections[id]; const [edit, setEdit] = useState(false)
  if (!c) return <main className="page"><Empty title="Esta coleção não existe mais"><a className="button quiet" href="#/explorar">Ir para Explorar</a></Empty></main>
  const list = c.articleIds.map((a) => s.articles[a]).filter(Boolean)
  return <main className="page"><Header title={c.title} up="/colecoes" />
    <div className="actions"><button className="link" onClick={() => setEdit(true)}>Renomear</button><button className="link" onClick={() => { if (confirm(`Excluir a coleção “${c.title}”? Os artigos continuam na biblioteca.`)) { void store.deleteCollection(id); go('/colecoes') } }}>Excluir coleção</button></div>
    {list.map((a) => <div key={a.id} className="collected"><Story a={a} /><button className="link" onClick={() => void store.toggleInCollection(id, a.id)}>Tirar da coleção</button></div>)}
    {!list.length && <Empty title="Coleção vazia"><p>Abra um artigo e use o menu para trazê-lo para cá.</p></Empty>}
    {edit && <NameSheet title="Renomear coleção" initial={c.title} onClose={() => setEdit(false)} onSave={(title) => void store.editCollection(id, { title: title.trim() })} />}</main>
}
