import { useEffect } from 'react'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { useHarvey } from '../data/store.ts'
import { usePath, useScrollRestore } from './router.ts'
import { Compass, House, Layers, Radar, UserRound } from 'lucide-react'
import { Empty } from './common.tsx'
import { Hoje } from './Hoje.tsx'
import { RadarScreen } from './Radar.tsx'
import { Colecao, Colecoes, Explorar, Lista } from './Explorar.tsx'
import { Artigo } from './Artigo.tsx'
import { Revisar } from './Revisar.tsx'
import { Aprendizado, Dados, Historico, Perfil, Preferencias } from './Perfil.tsx'
import { Diagnostico, Onboarding } from './Inicio.tsx'

const TABS = [['hoje', 'Hoje', House], ['radar', 'Radar', Radar], ['explorar', 'Explorar', Compass], ['revisar', 'Revisar', Layers], ['perfil', 'Perfil', UserRound]] as const
const PARENT: Record<string, string> = { colecao: 'explorar', colecoes: 'explorar', lista: 'explorar', preferencias: 'perfil', dados: 'perfil', historico: 'perfil', aprendizado: 'perfil' }
function UpdatePrompt() {
  const { needRefresh: [need, setNeed], updateServiceWorker } = useRegisterSW()
  return need ? <div className="notice" role="status"><p>Há uma nova versão do Harvey. Seu progresso será mantido.</p><button className="link" onClick={() => void updateServiceWorker(true)}>Atualizar</button><button className="link" onClick={() => setNeed(false)}>Depois</button></div> : null
}
export function App() {
  const s = useHarvey(); const path = usePath(); useScrollRestore(path)
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const apply = () => { const dark = s.prefs.theme === 'dark' || (s.prefs.theme === 'system' && mq.matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#111111' : '#fafaf8'); document.documentElement.dataset.text = s.prefs.textSize }
    apply(); mq.addEventListener('change', apply); return () => mq.removeEventListener('change', apply)
  }, [s.prefs.theme, s.prefs.textSize])
  if (!s.ready) return <main className="page"><p className="loading" role="status">Abrindo o Harvey…</p></main>
  const [, root, id, value] = path.split('/')
  const storage = !s.storageOk && <div className="notice" role="alert"><p>O armazenamento deste aparelho não está disponível. O que você fizer agora pode ser perdido ao fechar. Verifique se há espaço livre e se a navegação não é anônima.</p></div>
  if (root === 'diagnostico') return <>{storage}<Diagnostico /></>
  if (!s.prefs.onboardingCompleted) return <><UpdatePrompt />{storage}<Onboarding /></>
  const screens: Record<string, React.ReactNode> = { hoje: <Hoje />, radar: <RadarScreen />, explorar: <Explorar />, revisar: <Revisar />, perfil: <Perfil />, artigo: <Artigo key={id} id={id} />, colecao: <Colecao id={id} />, colecoes: <Colecoes />, lista: <Lista key={path} kind={id} value={value} />,
    preferencias: <Preferencias />, dados: <Dados />, historico: <Historico />, aprendizado: <Aprendizado /> }
  const active = PARENT[root] ?? root
  return <>
    <UpdatePrompt />{storage}
    {screens[root] ?? <main className="page"><Empty title="Página não encontrada"><a className="button" href="#/hoje">Ir para Hoje</a></Empty></main>}
    {root !== 'artigo' && <nav className="tabs" aria-label="Principal">{TABS.map(([k, t, I]) => <a key={k} href={`#/${k}`} aria-current={active === k ? 'page' : undefined}><I aria-hidden /><span>{t}</span></a>)}</nav>}
  </>
}
