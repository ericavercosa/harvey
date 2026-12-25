import { useEffect, useRef, useState } from 'react'
import { Bookmark, BookOpen, Check, Clock, Download, EllipsisVertical, FolderOpen, History, Library } from 'lucide-react'
import { store, useHarvey } from '../data/store.ts'
import type { Body } from '../domain/schema.ts'
import { categoryName, SERIES } from '../domain/taxonomy.ts'
import { dayKey, formatPartial } from '../domain/dates.ts'
import { Empty, Filters, Fold, Header, Label, minutes, Photo, Sheet, Story, useActiveTime } from './common.tsx'
import { NameSheet } from './Explorar.tsx'

const SOURCE = { primaria: 'fonte primária', estudo: 'estudo científico', referencia: 'obra de referência', imprensa: 'imprensa' }
export function Artigo({ id }: { id: string }) {
  const s = useHarvey(); const a = s.articles[id]; const r = store.reading(id)
  const [body, setBody] = useState<Body | null>(null); const [failed, setFailed] = useState(false); const [term, setTerm] = useState<string | null>(null)
  const [sheet, setSheet] = useState<'' | 'menu' | 'collections' | 'new'>(''); const [busy, setBusy] = useState(false); const [attempt, setAttempt] = useState(0)
  const initial = useRef(r.status === 'reading' ? r.position ?? 0 : 0); const restored = useRef(false)
  const [open, setOpen] = useState({ deep: initial.current > 0.05, time: false, sources: false }); const toggle = (k: keyof typeof open) => setOpen({ ...open, [k]: !open[k] })
  const exists = !!a; const version = a?.version
  useActiveTime('reading', id)
  useEffect(() => { if (exists) store.open(id) }, [id, exists])
  useEffect(() => { if (!exists) return; let on = true; setFailed(false); store.body(id).then((b) => on && setBody(b)).catch(() => on && setFailed(true)); return () => { on = false } }, [id, exists, version, attempt])
  // Volta ao ponto em que a leitura parou; do contrário, começa do topo.
  useEffect(() => { if (restored.current || (!body && !failed)) return; restored.current = true; const p = initial.current; window.scrollTo(0, p > 0.05 ? p * (document.documentElement.scrollHeight - innerHeight) : 0) }, [body, failed, id])
  const deep = open.deep
  useEffect(() => {
    let t = 0; const save = () => { const max = document.documentElement.scrollHeight - innerHeight; if (deep && restored.current && max > 0 && store.reading(id).status === 'reading') void store.updateReading(id, { position: Math.min(1, Math.max(0, scrollY / max)) }) }
    const on = () => { clearTimeout(t); t = window.setTimeout(save, 600) }; addEventListener('scroll', on, { passive: true }); return () => { clearTimeout(t); removeEventListener('scroll', on) }
  }, [id, deep])
  if (!a) return <main className="page detail"><Header up="/hoje" /><Empty title="Artigo não encontrado"><p>Ele pode fazer parte de um pacote que ainda não chegou a este aparelho.</p><a className="button quiet" href="#/hoje">Ir para Hoje</a></Empty></main>
  const wpm = s.prefs.wordsPerMinute; const here = !!s.downloaded[id]; const done = r.status === 'completed'
  const cards = Object.values(s.cards).filter((c) => c.articleId === id); const inReview = cards.filter((c) => s.cardStates[c.id]).length
  const related = a.relatedIds.map((x) => s.articles[x]).filter(Boolean); const cols = Object.values(s.collections); const inCols = cols.filter((c) => c.articleIds.includes(id))
  const offline = async () => { setBusy(true); try { await (here ? store.removeDownload(id) : store.download(id)) } catch { alert('Não foi possível concluir. Verifique a conexão e o espaço livre.') } finally { setBusy(false) } }
  const text = (p: string) => p.split(/\[\[(.+?)\]\]/).map((x, i) => (i % 2 ? <button key={i} className="term" aria-haspopup="dialog" onClick={() => setTerm(x)}>{x}</button> : x))
  const def = body?.glossaryTerms.find((g) => g.term === term); const img = a.image
  const date = a.eventAt && a.type === 'current_affairs' ? formatPartial(a.eventAt) : `publicado em ${formatPartial(dayKey(new Date(a.publishedAt)))}`
  return <main className="page detail">
    <Header up="/hoje"><button className="icon" aria-label={r.saved ? 'Tirar dos salvos' : 'Salvar'} aria-pressed={r.saved} onClick={() => void store.updateReading(id, { saved: !r.saved })}><Bookmark aria-hidden fill={r.saved ? 'currentColor' : 'none'} /></button><button className="icon" aria-label="Mais opções" aria-haspopup="dialog" onClick={() => setSheet('menu')}><EllipsisVertical aria-hidden /></button></Header>
    <header className="headline"><p className="kicker">{a.categoryIds.map(categoryName).join(' · ')}</p><h1>{a.title}</h1>{a.series && <p className="meta"><a href={`#/lista/serie/${a.series}`}>Série: {SERIES[a.series]}</a></p>}{a.isExample && <p className="note"><strong>Conteúdo de exemplo.</strong></p>}
      <p className="meta clock"><Clock aria-hidden /><span>{minutes(a.fullWords, wpm)} min de leitura · {date}{a.updatedAt !== a.publishedAt && ` · atualizado em ${formatPartial(dayKey(new Date(a.updatedAt)))}`}</span></p></header>
    {a.corrections.map((c) => <p key={c.date + c.reason} className="note correction"><strong>Correção em {formatPartial(c.date)}.</strong> {c.reason}</p>)}
    {img && <figure><Photo a={a} eager /><figcaption>{img.caption} Imagem: <a href={img.sourceUrl} target="_blank" rel="noopener noreferrer">{img.author}</a>, {img.licenseUrl ? <a href={img.licenseUrl} target="_blank" rel="noopener noreferrer">{img.license}</a> : img.license}. Versão em preto e branco, recortada.</figcaption></figure>}
    <p className="standfirst">{a.summary}</p>
    <Fold icon={BookOpen} label="Para aprofundar" note={`${minutes(a.fullWords - a.summaryWords, wpm)} min`} open={deep} onToggle={() => toggle('deep')}>
      {body ? body.sections.map((x) => <section key={x.heading} className="prose"><h3>{x.heading}</h3>{x.paragraphs.map((p, i) => <p key={i}>{text(p)}</p>)}</section>)
        : failed ? <Empty title="Texto completo indisponível"><p>Este artigo não está baixado e não foi possível buscá-lo agora. O resumo acima continua disponível.</p><button className="button quiet" onClick={() => setAttempt(attempt + 1)}>Tentar de novo</button></Empty> : <p className="loading" role="status">Abrindo o texto…</p>}
    </Fold>
    {body && body.timelineEvents.length > 0 && <Fold icon={History} label="Cronologia" open={open.time} onToggle={() => toggle('time')}><ol className="timeline">{body.timelineEvents.map((t) => <li key={t.date + t.label}><time>{t.label}</time><p>{t.description}</p><p className="meta">{t.approximate && 'Data aproximada. '}Fonte: {a.sources.find((x) => x.id === t.sourceId)?.publisher}</p></li>)}</ol></Fold>}
    <Fold icon={Library} label="Fontes" note={String(a.sources.length)} open={open.sources} onToggle={() => toggle('sources')}><p className="note">{a.verificationStatus === 'primaria' ? 'Conferido em pelo menos uma fonte primária ou estudo.' : 'Conferido em obras de referência ou imprensa especializada, não em fonte primária.'}</p>
      <ul className="sources">{a.sources.map((x) => <li key={x.id}><a href={x.url} target="_blank" rel="noopener noreferrer">{x.title}</a><p className="meta">{[x.author, x.publisher, SOURCE[x.type], x.publicationDate && formatPartial(x.publicationDate), `consultado em ${formatPartial(x.consultedAt)}`].filter(Boolean).join(' · ')}</p>{x.licenseNote && <p className="meta">{x.licenseNote}</p>}</li>)}</ul></Fold>
    <button className="line offline" disabled={busy} onClick={() => void offline()}>{here ? <Check aria-hidden className="row-icon" /> : <Download aria-hidden className="row-icon" />}<span className="row-label">{here ? 'Disponível offline' : 'Salvar para ler offline'}</span><span className="row-note">{busy ? 'Aguarde…' : here ? 'Remover cópia' : ''}</span></button>
    {body?.conversationHook && <section className="hook"><Label>Gancho de conversa</Label><p>{body.conversationHook}</p></section>}
    <section className="finish">
      {done ? <><p role="status"><strong>{r.depth === 'full' ? 'Leitura concluída' : 'Resumo concluído'}.</strong> {inReview > 0 && `${inReview} ${inReview === 1 ? 'cartão está' : 'cartões estão'} na sua revisão.`}</p>
        <div className="actions">{r.depth !== 'full' && deep && body && <button className="link" onClick={() => void store.complete(id, 'full')}>Li o texto completo</button>}<button className="link" onClick={() => void store.undoComplete(id)}>Desfazer conclusão</button></div></>
        : <button className="button" onClick={() => void store.complete(id, deep && body ? 'full' : 'summary')}>{deep && body ? 'Concluir leitura' : 'Concluir resumo'}</button>}
    </section>
    {related.length > 0 && <section><Label>Continue por aqui</Label>{related.map((x) => <Story key={x.id} a={x} />)}</section>}
    {def && <Sheet title={def.term} onClose={() => setTerm(null)}><p>{def.definition}</p></Sheet>}
    {sheet === 'menu' && <Sheet title="Opções do artigo" onClose={() => setSheet((x) => (x === 'menu' ? '' : x))}><ul className="plain">
      <li><button className="line" onClick={() => setSheet('collections')}><FolderOpen aria-hidden className="row-icon" /><span className="row-label">Salvar em coleção</span><span className="row-note">{inCols.length || ''}</span></button></li>
      <li><label className="check"><input type="checkbox" checked={r.known} onChange={() => void store.updateReading(id, { known: !r.known })} />Já conheço este assunto</label></li>
      {cards.length > 0 && !done && <li>{inReview ? <span>Cartões já estão na revisão</span> : <button className="line" onClick={() => void store.addCards(id)}><span className="row-label">Adicionar {cards.length} cartões à revisão sem concluir</span></button>}</li>}</ul>
      <p className="field">Esta leitura foi</p><Filters label="Avaliação da leitura" value={r.feedback ?? ''} onChange={(v) => void store.updateReading(id, { feedback: v === r.feedback || !v ? undefined : v })} options={[['liked', 'Interessante'], ['not_interesting', 'Não muito']]} />
      <p className="field">Tamanho do texto</p><TextSize /></Sheet>}
    {sheet === 'collections' && <Sheet title="Coleções" onClose={() => setSheet((x) => (x === 'collections' ? '' : x))}>{cols.map((c) => <label key={c.id} className="check"><input type="checkbox" checked={c.articleIds.includes(id)} onChange={() => void store.toggleInCollection(c.id, id)} />{c.title}</label>)}{!cols.length && <p>Você ainda não tem coleções.</p>}<button className="button" onClick={() => setSheet('new')}>Nova coleção</button></Sheet>}
    {sheet === 'new' && <NameSheet title="Nova coleção" onClose={() => setSheet('')} onSave={(t) => void store.createCollection(t, [id])} />}
  </main>
}
export function TextSize() { const { prefs } = useHarvey(); return <Filters label="Tamanho do texto" value={prefs.textSize} onChange={(textSize) => void store.setPrefs({ textSize })} options={[['normal', 'Normal'], ['large', 'Grande'], ['larger', 'Maior']]} /> }
