import { describe, expect, it } from 'vitest'
// @ts-expect-error script em JavaScript, sem tipos
import { canonical, dedupe, parseFeed, rising, similar } from '../scripts/radar.mjs'
describe('radar', () => {
  it('lê RSS e Atom, decodifica e descarta itens sem data', () => {
    const rss = '<rss><item><title><![CDATA[Copom &amp; juros]]></title><link>http://a.com/x/?utm_source=rss</link><pubDate>Thu, 24 Dec 2026 20:00:00 -0300</pubDate></item><item><title>Sem data</title><link>http://a.com/y</link></item></rss>'
    expect(parseFeed(rss)).toEqual([{ title: 'Copom & juros', url: 'https://a.com/x', publishedAt: '2026-12-24T23:00:00.000Z' }])
    expect(parseFeed('<feed><entry><title>Olá</title><link rel="alternate" href="https://b.com/z"/><published>2026-12-24T10:00:00Z</published></entry></feed>')[0].url).toBe('https://b.com/z')
  })
  it('unifica endereços', () => { expect(canonical('http://a.com/n/?utm_medium=x&id=2#topo')).toBe('https://a.com/n?id=2') })
  it('junta a mesma notícia e lista a outra fonte', () => { const i = (source: string, title: string, url: string) => ({ source, title, url, publishedAt: '2026-12-24T10:00:00Z' }); const r = dedupe([i('A', 'Copom mantém Selic em 13,75% ao ano', 'https://a.com/1'), i('B', 'Copom mantém taxa Selic em 13,75%', 'https://b.com/1'), i('A', 'Chuva atinge o Sul', 'https://a.com/2')]); expect(r).toHaveLength(2); expect(r[0].alsoIn).toHaveLength(1) })
  it('não junta assuntos diferentes', () => { expect(similar('Lula recebe presidente do Chile', 'Presidente do Chile visita vinícola')).toBe(false) })
  it('em alta exige crescimento real e filtra páginas técnicas', () => {
    const prev = Array.from({ length: 7 }, () => new Map([['Brasil', 3500], ['Natal', 1000]])); const r = rising([{ article: 'Wikipédia:Página_principal', views: 90000 }, { article: 'Clint_Eastwood', views: 9000 }, { article: 'Scott_Eastwood', views: 7000 }, { article: 'Natal', views: 6000 }, { article: 'Brasil', views: 3700 }], prev)
    expect(r.map((x: { title: string }) => x.title)).toEqual(['Clint Eastwood', 'Natal'])
  })
})
