import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { ArrowLeft, Atom, BookOpen, Brain, Briefcase, ChevronDown, ChevronRight, Coins, Cpu, Feather, Globe, Landmark, MessagesSquare, Mountain, Music, Palette, Plane, Scale, Sprout, Trophy, Wine, type LucideIcon } from 'lucide-react'
import { store, uid, useHarvey, type SyncState } from '../data/store.ts'
import { categoryName } from '../domain/taxonomy.ts'
import { formatInstant, formatPartial } from '../domain/dates.ts'
import { ActiveTimer } from '../domain/timer.ts'
import type { Article, StudyEvent } from '../domain/schema.ts'
import { back } from './router.ts'

export const CATEGORY_ICON: Record<string, LucideIcon> = {
  historia: Landmark, geopolitica: Globe, economia: Coins, literatura: BookOpen, esportes: Trophy, musica: Music, ciencia: Atom, tecnologia: Cpu, psicologia: Brain, geografia: Mountain,
  negocios: Briefcase, 'politica-sociedade': Scale, 'arte-cultura': Palette, comunicacao: MessagesSquare, turismo: Plane, gastronomia: Wine, filosofia: Feather, desenvolvimento: Sprout,
}
export const minutes = (words: number, wpm: number) => Math.max(1, Math.round(words / wpm))

/** Título à esquerda, ações à direita. Com `up`, vira cabeçalho de página interna. */
export function Header({ title, up, children }: { title?: ReactNode; up?: string; children?: ReactNode }) {
  if (up) return <><div className="bar"><button className="icon" aria-label="Voltar" onClick={() => back(up)}><ArrowLeft aria-hidden /></button><span className="bar-actions">{children}</span></div>{title && <h1 className="page-title">{title}</h1>}</>
  return <header className="top"><h1>{title}</h1><span className="bar-actions">{children}</span></header>
}
/** A proporção fica reservada; se a foto não estiver disponível, o espaço some. */
export function Photo({ a, eager, thumb }: { a: Article; eager?: boolean; thumb?: boolean }) {
  const [gone, setGone] = useState(false); const src = store.photo(a)
  if (!a.image || !src || gone) return null
  return <img className={thumb ? 'thumb' : 'photo'} src={src} alt={thumb ? '' : a.image.alt} width={960} height={640} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setGone(true)} />
}
export function Meta({ a, category }: { a: Article; category?: boolean }) {
  const { prefs, readings, downloaded } = useHarvey(); const r = readings[a.id]; const bits: string[] = []
  if (category) bits.push(categoryName(a.categoryIds[0]))
  if (a.type === 'current_affairs' && a.eventAt) bits.push(formatPartial(a.eventAt))
  bits.push(`${minutes(a.fullWords, prefs.wordsPerMinute)} min`)
  if (r?.status === 'completed') bits.push('lido'); else if (r?.status === 'reading') bits.push('em leitura')
  if (r?.known) bits.push('já conheço'); if (!downloaded[a.id]) bits.push('não baixado')
  return <p className="meta">{bits.join(' · ')}</p>
}
export const Lead = ({ a, kicker, eager }: { a: Article; kicker?: string; eager?: boolean }) =>
  <article className="lead"><a href={`#/artigo/${a.id}`}><p className="kicker">{kicker ?? categoryName(a.categoryIds[0])}{a.isExample && ' · exemplo'}</p><Photo a={a} eager={eager} /><h2>{a.title}</h2><p className="deck">{a.summary}</p><Meta a={a} /></a></article>
export const Story = ({ a }: { a: Article }) =>
  <article className="story"><a href={`#/artigo/${a.id}`}><Photo a={a} thumb /><div><h3>{a.title}</h3><p className="deck">{a.summary}</p><Meta a={a} category /></div></a></article>

export const Label = ({ children }: { children: ReactNode }) => <h2 className="label">{children}</h2>
export function Row({ icon: I, label, note, href, onClick }: { icon?: LucideIcon; label: ReactNode; note?: ReactNode; href?: string; onClick?: () => void }) {
  const inner = <>{I && <I aria-hidden className="row-icon" />}<span className="row-label">{label}</span>{note !== undefined && <span className="row-note">{note}</span>}<ChevronRight aria-hidden className="row-chevron" /></>
  return <li>{href ? <a className="line" href={href}>{inner}</a> : <button className="line" onClick={onClick}>{inner}</button>}</li>
}
export function Fold({ icon: I, label, note, open, onToggle, children }: { icon: LucideIcon; label: string; note?: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  return <section className="fold"><h2><button className="line" aria-expanded={open} onClick={onToggle}><I aria-hidden className="row-icon" /><span className="row-label">{label}</span>{note && <span className="row-note">{note}</span>}<ChevronDown aria-hidden className="row-chevron" /></button></h2>{open && <div className="fold-body">{children}</div>}</section>
}
export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => <div className="empty"><h2>{title}</h2>{children}</div>

export function syncText(s: SyncState, what: string) {
  if (s.status === 'loading') return 'Atualizando…'
  const last = s.lastSuccessAt ? `Última atualização: ${formatInstant(s.lastSuccessAt)}` : `${what} ainda não foi carregado neste aparelho`
  return [s.message?.replace(/\.$/, ''), last, s.status === 'ok' && s.newArticles ? `${s.newArticles} ${s.newArticles === 1 ? 'artigo novo' : 'artigos novos'}` : ''].filter(Boolean).join('. ') + '.'
}
export function SyncLine({ s, what }: { s: SyncState; what: string }) {
  const bad = s.status === 'error' || s.status === 'offline'
  return <div className="syncline" role="status"><p>{syncText(s, what)}</p>{bad && <button className="link" onClick={() => void store.sync(true)}>Tentar de novo</button>}</div>
}
export const Filters = <T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) =>
  <div className="filters" role="group" aria-label={label}>{options.map(([v, t]) => <button key={v} aria-pressed={v === value} onClick={() => onChange(v)}>{t}</button>)}</div>
export function Tabs<T extends string>({ label, options, value, onChange }: { label: string; options: [T, string][]; value: T; onChange: (v: T) => void }) {
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const i = options.findIndex(([v]) => v === value); const n = (i + (e.key === 'ArrowRight' ? 1 : options.length - 1)) % options.length
    onChange(options[n][0]); (e.currentTarget.children[n] as HTMLElement).focus()
  }
  return <div className="tablist" role="tablist" aria-label={label} onKeyDown={key}>{options.map(([v, t]) => <button key={v} role="tab" id={`tab-${v}`} aria-controls="painel" aria-selected={v === value} tabIndex={v === value ? 0 : -1} onClick={() => onChange(v)}>{t}</button>)}</div>
}

let opener: HTMLElement | null = null
/** Modal nativo: prende o foco e o devolve a quem abriu, mesmo quando um modal leva a outro. */
export function Sheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!; const from = document.activeElement as HTMLElement | null
    if (from && from !== document.body && !from.closest('dialog')) opener = from
    if (!d.open) d.showModal()
    return () => { setTimeout(() => { if (!document.querySelector('dialog[open]') && opener?.isConnected) opener.focus({ preventScroll: true }) }) }
  }, [])
  return <dialog ref={ref} className="sheet" aria-label={title} onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current!.close() }}>
    <div><h2>{title}</h2>{children}<button className="button quiet" onClick={() => ref.current!.close()}>Fechar</button></div></dialog>
}
/** Mede o tempo ativo e grava uma única entrada por sessão. */
export function useActiveTime(type: StudyEvent['type'], articleId?: string) {
  useEffect(() => {
    const t = new ActiveTimer(Date.now(), document.visibilityState === 'visible'); const base = { id: uid(), type, articleId, occurredAt: new Date().toISOString() }
    const save = () => store.recordStudy({ ...base, activeSeconds: t.seconds(Date.now()) })
    const act = () => t.activity(Date.now()); const vis = () => { if (document.visibilityState === 'visible') t.show(Date.now()); else { t.hide(Date.now()); save() } }
    const evs = ['pointerdown', 'scroll', 'keydown', 'touchmove'] as const; evs.forEach((e) => window.addEventListener(e, act, { passive: true })); document.addEventListener('visibilitychange', vis)
    const every = setInterval(save, 15_000)
    return () => { clearInterval(every); evs.forEach((e) => window.removeEventListener(e, act)); document.removeEventListener('visibilitychange', vis); save() }
  }, [type, articleId])
}
