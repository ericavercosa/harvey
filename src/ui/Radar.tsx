import { useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { store, useHarvey } from '../data/store.ts'
import type { Radar } from '../domain/schema.ts'
import { CATEGORIES, categoryName } from '../domain/taxonomy.ts'
import { formatInstant, formatPartial } from '../domain/dates.ts'
import { Empty, Header, Label, Story, SyncLine, Tabs } from './common.tsx'

const FIRST = 12
let kept: 'news' | 'trends' = 'news'
const News = ({ items }: { items: Radar['items'] }) => <ul className="news">{items.map((i) => <li key={i.id}><a href={i.url} target="_blank" rel="noopener noreferrer"><p className="meta">{formatInstant(i.publishedAt)} · {i.source}</p><h3>{i.title}</h3>{i.categoryId && <p className="meta">{categoryName(i.categoryId)}</p>}</a>
  {i.alsoIn.length > 0 && <p className="meta also">Também em {i.alsoIn.map((o, n) => <span key={o.url}>{n > 0 && ', '}<a href={o.url} target="_blank" rel="noopener noreferrer">{o.source}</a></span>)}</p>}</li>)}</ul>
export function RadarScreen() {
  const { radar, radarSync, articles } = useHarvey(); const [tab, setTab] = useState(kept); const [cat, setCat] = useState(''); const [all, setAll] = useState(false)
  const context = Object.values(articles).filter((a) => a.type === 'current_affairs').sort((a, b) => (b.eventAt ?? '').localeCompare(a.eventAt ?? '')).slice(0, 5)
  const old = radar && Date.now() - Date.parse(radar.generatedAt) > 36 * 3600_000
  const cats = CATEGORIES.filter((c) => radar?.items.some((i) => i.categoryId === c.id)); const items = radar?.items.filter((i) => !cat || i.categoryId === cat) ?? []; const bad = radarSync.status === 'error' || radarSync.status === 'offline'
  return <main className="page">
    <Header title="Radar"><button className="icon" aria-label="Atualizar" disabled={radarSync.status === 'loading'} onClick={() => void store.sync(true)}><RefreshCw aria-hidden /></button></Header>
    <Tabs label="Seções do Radar" value={tab} onChange={(t) => { kept = t; setTab(t) }} options={[['news', 'Atualidades'], ['trends', 'Em alta']]} />
    {!radar || bad ? <SyncLine s={radarSync} what="O Radar" /> : <div className="syncline" role="status"><p>{radarSync.status === 'loading' ? 'Atualizando…' : `Última atualização: ${formatInstant(radar.generatedAt)}.`}</p></div>}
    {old && <p className="note">Esta lista tem mais de um dia. Trate como passado, não como agora.</p>}
    <div id="painel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
      {tab === 'news' ? <>
        {radar ? <>{cats.length > 0 && <select className="bare" aria-label="Tema das notícias" value={cat} onChange={(e) => setCat(e.target.value)}><option value="">Todos os temas</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>}
          <News items={all ? items : items.slice(0, FIRST)} />{!all && items.length > FIRST && <button className="button quiet" onClick={() => setAll(true)}>Mostrar todas ({items.length})</button>}
          <p className="note">Manchetes das próprias fontes, com link para o original. O Harvey não verificou nem resumiu estes textos.</p></>
          : <Empty title="Sem notícias por enquanto"><p>As manchetes aparecem quando houver conexão. Os artigos com contexto continuam disponíveis.</p></Empty>}
        {context.length > 0 && <section><Label>Com contexto no Harvey</Label>{context.map((a) => <Story key={a.id} a={a} />)}</section>}
      </> : radar?.trends?.items.length ? <>
        <ol className="trends">{radar.trends.items.map((t) => <li key={t.url}><a href={t.url} target="_blank" rel="noopener noreferrer"><h3>{t.title}</h3><p className="meta">{t.ratio.toLocaleString('pt-BR')} vezes a leitura habitual na Wikipédia</p></a></li>)}</ol>
        <p className="note">{radar.trends.method} Dados de {formatPartial(radar.trends.date)}. <a href={radar.trends.sourceUrl} target="_blank" rel="noopener noreferrer">{radar.trends.source}</a>.</p></>
        : <><Empty title="Sem sinal de tendência agora"><p>O Harvey só mostra o que está em alta quando há dados que comprovem.{items.length > 0 && ' Abaixo, assuntos recentes, sem indicação de popularidade.'}</p></Empty>{items.length > 0 && <section><Label>Assuntos recentes</Label><News items={items.slice(0, 6)} /></section>}</>}
    </div>
  </main>
}
