import { createRoot } from 'react-dom/client'
import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/inter/wght.css'
import './ui/styles.css'
import { App } from './ui/App.tsx'
import { store } from './data/store.ts'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
createRoot(document.getElementById('root')!).render(<App />)
void store.init().then(() => { void navigator.storage?.persist?.().catch(() => {}); return store.sync() })
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void store.sync() })
window.addEventListener('online', () => void store.sync(true))
