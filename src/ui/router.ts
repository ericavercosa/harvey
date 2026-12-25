import { useLayoutEffect, useSyncExternalStore } from 'react'
const path = () => decodeURI(location.hash.replace(/^#/, '')) || '/hoje'
const scrolls = new Map<string, number>()
let current = typeof location === 'undefined' ? '/hoje' : path()
const subs = new Set<() => void>()
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { scrolls.set(current, window.scrollY); current = path(); subs.forEach((f) => f()) })
export const go = (to: string) => { location.hash = to }
export const back = (fallback = '/hoje') => { if (history.length > 1) history.back(); else go(fallback) }
export const usePath = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f) } }, () => current)
/** Listas voltam ao ponto em que estavam; artigos cuidam da própria posição. */
export function useScrollRestore(p: string) { useLayoutEffect(() => { if (!p.startsWith('/artigo/')) window.scrollTo(0, scrolls.get(p) ?? 0) }, [p]) }
