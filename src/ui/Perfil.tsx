import { useEffect, useRef, useState } from 'react'
import { Brain, Database, History, Settings } from 'lucide-react'
import { store, useHarvey } from '../data/store.ts'
import { parseBackup } from '../domain/backup.ts'
import { recallByCategory, studyStats, MIN_SAMPLE } from '../domain/stats.ts'
import { categoryName } from '../domain/taxonomy.ts'
import { dayKey, formatInstant, formatPartial } from '../domain/dates.ts'
import type { Backup } from '../domain/schema.ts'
import { Filters, Header, Label, Row, Sheet } from './common.tsx'
import { CollectionRows } from './Explorar.tsx'
import { TextSize } from './Artigo.tsx'
import { Interests } from './Inicio.tsx'

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`
const useStats = () => { const s = useHarvey(); return studyStats(Object.values(s.studyEvents), Object.values(s.readings), s.reviewEvents, new Date()) }
export function Perfil() {
  const s = useHarvey(); const st = useStats(); const max = Math.max(1, ...st.days.map((d) => d.minutes)); const read = Object.values(s.readings).filter((r) => r.status === 'completed').length
  const any = st.days.some((d) => d.minutes) || st.completed.week > 0
  return <main className="page"><Header title="Perfil" />
    <div className="person"><span aria-hidden>E</span><h2>Erica</h2></div>
    <section><Label>Sua semana</Label>{any ? <>
      <div className="figures"><p><strong>{st.minutes.week}</strong> min</p><p><strong>{st.completed.week}</strong> {st.completed.week === 1 ? 'artigo' : 'artigos'}</p></div>
      <ol className="bars" aria-label="Minutos ativos por dia nesta semana">{st.days.map((d) => <li key={d.day} data-today={d.today || undefined}><span className="bar-value">{d.minutes || ''}<span className="sr">{d.minutes ? ' minutos' : 'sem atividade'}</span></span><i style={{ height: `${(d.minutes / max) * 5}rem` }} /><span>{d.label}</span></li>)}</ol></>
      : <p className="note">Ainda não há atividade nesta semana.</p>}
      <p className="note">{plural(st.activeDays, 'dia', 'dias')} com leitura ou revisão nos últimos 28. Pausas fazem parte.</p></section>
    <section><Label>Coleções</Label><CollectionRows /></section>
    <section><ul className="rows"><Row icon={Brain} label="O que você tem lembrado" href="#/aprendizado" /><Row icon={History} label="Histórico" note={read || ''} href="#/historico" /><Row icon={Settings} label="Preferências" href="#/preferencias" /><Row icon={Database} label="Offline, backup e dados" href="#/dados" /></ul></section>
  </main>
}
export function Aprendizado() {
  const s = useHarvey(); const st = useStats(); const recall = recallByCategory(s.reviewEvents, s.articles); const diag = Object.values(s.attempts); const pending = diag.some((a) => !a.completedAt)
  return <main className="page"><Header title="O que você tem lembrado" up="/perfil" />
    <section><Label>Por tema</Label>{recall.length ? <ul className="plain">{recall.map((c) => <li key={c.categoryId}><span>{categoryName(c.categoryId)}</span><span>{c.enough ? `${c.recalled} de ${c.n} respostas` : `dados insuficientes (${c.n} de ${MIN_SAMPLE})`}</span></li>)}</ul> : <p className="note">Aparece depois das primeiras revisões.</p>}</section>
    <section><Label>Seu ritmo</Label><table className="stats"><thead><tr><td /><th scope="col">Hoje</th><th scope="col">Semana</th><th scope="col">Mês</th></tr></thead><tbody><tr><th scope="row">Minutos ativos</th><td>{st.minutes.today}</td><td>{st.minutes.week}</td><td>{st.minutes.month}</td></tr><tr><th scope="row">Artigos concluídos</th><td>{st.completed.today}</td><td>{st.completed.week}</td><td>{st.completed.month}</td></tr></tbody></table></section>
    <section><Label>Diagnóstico</Label><p>Uma amostra da sua familiaridade com os temas. Não é uma nota.</p><a className="button quiet" href="#/diagnostico">{pending ? 'Continuar diagnóstico' : diag.length ? 'Ver diagnóstico' : 'Fazer diagnóstico inicial'}</a></section></main>
}
export function Historico() {
  const s = useHarvey(); const list = Object.values(s.readings).filter((r) => r.status === 'completed' && s.articles[r.articleId]).sort((a, b) => (b.readAt ?? '').localeCompare(a.readAt ?? ''))
  return <main className="page"><Header title="Histórico" up="/perfil" />{list.length ? <ul className="rows">{list.map((r) => <Row key={r.articleId} label={s.articles[r.articleId].title} note={r.readAt && formatPartial(dayKey(new Date(r.readAt)))} href={`#/artigo/${r.articleId}`} />)}</ul> : <p className="note">Os artigos concluídos aparecem aqui.</p>}</main>
}
export function Preferencias() {
  const { prefs } = useHarvey()
  return <main className="page"><Header title="Preferências" up="/perfil" />
    <section><Label>Aparência</Label><Filters label="Tema" value={prefs.theme} onChange={(theme) => void store.setPrefs({ theme })} options={[['system', 'Sistema'], ['light', 'Claro'], ['dark', 'Escuro']]} /></section>
    <section><Label>Tamanho do texto dos artigos</Label><TextSize /></section>
    <section><Label>Temas prioritários</Label><Interests /></section>
    <section><Label>Leitura e revisão</Label><ul className="plain">
      <li><label htmlFor="new">Cartões novos por dia</label><select id="new" value={prefs.newCardsPerDay} onChange={(e) => void store.setPrefs({ newCardsPerDay: +e.target.value })}>{[0, 5, 10, 15, 20, 30].map((n) => <option key={n}>{n}</option>)}</select></li>
      <li><label htmlFor="wpm">Palavras lidas por minuto</label><select id="wpm" value={prefs.wordsPerMinute} onChange={(e) => void store.setPrefs({ wordsPerMinute: +e.target.value })}>{[150, 180, 220, 260, 300].map((n) => <option key={n}>{n}</option>)}</select></li></ul></section></main>
}
export function Dados() {
  const s = useHarvey(); const [preview, setPreview] = useState<Backup | null>(null); const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false); const file = useRef<HTMLInputElement>(null)
  const [space, setSpace] = useState<{ used: number; safe: boolean } | null>(null); const down = Object.keys(s.downloaded); const missing = Object.keys(s.articles).filter((a) => !s.downloaded[a])
  useEffect(() => { void (async () => { try { const e = await navigator.storage.estimate(); setSpace({ used: (e.usage ?? 0) / 1048576, safe: await navigator.storage.persisted() }) } catch { /* não informado pelo navegador */ } })() }, [down.length])
  const exportNow = async () => {
    const data = JSON.stringify(await store.exportBackup()); const name = `harvey-backup-${dayKey(new Date())}.json`; const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }))
    const l = document.createElement('a'); l.href = url; l.download = name; l.click(); setTimeout(() => URL.revokeObjectURL(url), 30_000); setMsg(`Backup criado: ${name}. Guarde uma cópia fora do celular.`)
  }
  const read = async (f?: File) => { if (!f) return; const r = parseBackup(await f.text()); if (file.current) file.current.value = ''; if (r.ok) { setMsg(''); setPreview(r.backup) } else setMsg(`${r.error} Nada foi alterado.`) }
  const all = async () => { setBusy(true); let bad = 0; for (const a of missing) await store.download(a).catch(() => bad++); setBusy(false); setMsg(bad ? `${plural(bad, 'artigo não pôde ser baixado', 'artigos não puderam ser baixados')}.` : 'Todos os artigos foram baixados.') }
  return <main className="page"><Header title="Offline, backup e dados" up="/perfil" />
    {msg && <p role="status" className="note correction"><strong>{msg}</strong></p>}
    <section><Label>Leitura sem internet</Label><p>{plural(down.length, 'artigo baixado', 'artigos baixados')} de {Object.keys(s.articles).length}.{space && ` O Harvey usa ${space.used.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB, com fotos.`}</p>
      <label className="check"><input type="checkbox" checked={s.prefs.autoDownload} onChange={(e) => void store.setPrefs({ autoDownload: e.target.checked })} />Baixar artigos novos automaticamente</label>
      {missing.length > 0 && <button className="button quiet" disabled={busy} onClick={() => void all()}>{busy ? 'Baixando…' : missing.length === 1 ? 'Baixar o que falta' : `Baixar os ${missing.length} que faltam`}</button>}</section>
    <section><Label>Backup</Label><p>Limpar os dados do navegador, perder ou trocar de aparelho apaga seu progresso. Ler sem internet não substitui o backup.</p>{space && <p className="note">{space.safe ? 'O navegador prometeu não apagar estes dados por falta de espaço.' : 'O navegador pode apagar estes dados se faltar espaço. Instalar o app na tela inicial ajuda a evitar isso.'}</p>}
      <button className="button" onClick={() => void exportNow()}>Exportar backup</button><button className="button quiet" onClick={() => file.current?.click()}>Importar backup</button><input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => void read(e.target.files?.[0])} /></section>
    <section><Label>Seus dados</Label><p>Tudo o que você lê, responde e escolhe fica neste aparelho. O Harvey não tem conta, anúncios nem rastreamento.</p><button className="button quiet" onClick={() => { if (confirm('Apagar todo o progresso, coleções, cartões e preferências deste aparelho? Não dá para desfazer sem um backup.')) void store.wipe().then(() => { location.hash = '/hoje'; return store.sync(true) }).catch(() => setMsg('Não foi possível apagar.')) }}>Apagar tudo deste aparelho</button></section>
    {preview && <Sheet title="Importar este backup?" onClose={() => setPreview(null)}><p>Criado {formatInstant(preview.exportedAt)}. Contém:</p><ul className="plain"><li><span>Leituras concluídas</span><span>{preview.data.readings.filter((r) => r.status === 'completed').length}</span></li><li><span>Cartões na revisão</span><span>{preview.data.cardStates.length}</span></li><li><span>Respostas de revisão</span><span>{preview.data.reviewEvents.length}</span></li><li><span>Coleções</span><span>{preview.data.collections.length}</span></li><li><span>Artigos</span><span>{preview.data.articles.length}</span></li></ul>
      <p className="note">O backup será somado ao que já existe. Em conflito, fica o registro mais recente. As preferências serão as do backup.</p><button className="button" onClick={() => { const b = preview; setPreview(null); store.importBackup(b).then(() => setMsg('Backup importado.')).catch((e: Error) => setMsg(e.message)) }}>Importar</button></Sheet>}
  </main>
}
