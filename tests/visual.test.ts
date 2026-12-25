import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { packageSchema, prefsSchema } from '../src/domain/schema.ts'
import { studyStats } from '../src/domain/stats.ts'

const css = readFileSync('src/ui/tokens.css', 'utf8')
const vars = (block: string) => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*(#[0-9a-f]{3,6})\b/gi)].map((m) => [m[1], m[2]]))
const light = vars(css.slice(0, css.indexOf("[data-theme='dark']"))); const dark = { ...light, ...vars(css.slice(css.indexOf("[data-theme='dark']"), css.indexOf("[data-text="))) }
const lum = (h: string) => { const x = h.length === 4 ? [...h.slice(1)].map((c) => c + c).join('') : h.slice(1); const [r, g, b] = [0, 2, 4].map((i) => { const v = parseInt(x.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }

describe('design system', () => {
  for (const [name, t] of [['claro', light], ['escuro', dark]] as const) {
    it(`tema ${name}: todo texto alcança 4,5:1`, () => {
      const pairs = [['text-primary', 'background'], ['text-primary', 'surface'], ['text-secondary', 'background'], ['text-secondary', 'surface'], ['text-muted', 'background'], ['text-muted', 'surface'], ['accent', 'background'], ['accent', 'surface'], ['accent', 'accent-subtle'], ['text-primary', 'accent-subtle'], ['on-accent', 'accent-strong']]
      for (const [a, b] of pairs) expect(ratio(t[a], t[b]), `${a} sobre ${b}`).toBeGreaterThanOrEqual(4.5)
    })
    it(`tema ${name}: foco e limites de controle alcançam 3:1`, () => { for (const a of ['focus', 'control-border']) for (const b of ['background', 'surface']) expect(ratio(t[a], t[b]), `${a} sobre ${b}`).toBeGreaterThanOrEqual(3) })
  }
  it('cores só existem no arquivo de tokens', () => { for (const f of readdirSync('src/ui').filter((x) => x !== 'tokens.css' && x !== 'App.tsx')) expect(readFileSync(`src/ui/${f}`, 'utf8').match(/#[0-9a-f]{3,8}\b(?!\/)|rgba?\(/gi) ?? [], f).toEqual([]) })
})
describe('fotos', () => {
  const pack = packageSchema.parse(JSON.parse(readFileSync('public/content/2026-12-25-inicial.json', 'utf8')))
  it('toda foto tem arquivo, licença livre, autoria, origem e descrição', () => {
    for (const a of pack.articles) if (a.image) { expect(existsSync(`public/media/${a.image.file}`), a.id).toBe(true); expect(a.image.license, a.id).toMatch(/^(domínio público|cc0|cc by(-sa)? \d)/i); expect(a.image.sourceUrl).toContain('commons.wikimedia.org'); expect(a.image.alt.length).toBeGreaterThan(15) }
  })
})
describe('preferências e semana', () => {
  it('backup antigo, sem tamanho de texto, continua válido', () => { expect(prefsSchema.parse({ schemaVersion: 1, priorityCategoryIds: [], theme: 'dark', language: 'pt-BR', newCardsPerDay: 10, wordsPerMinute: 220, autoDownload: true, onboardingCompleted: true }).textSize).toBe('normal') })
  it('gráfico da semana começa na segunda e marca hoje', () => { const now = new Date(2026, 11, 25, 12); const d = studyStats([{ id: '1', type: 'reading', occurredAt: new Date(2026, 11, 21, 9).toISOString(), activeSeconds: 300 }], [], [], now).days; expect(d.map((x) => x.minutes)).toEqual([5, 0, 0, 0, 0, 0, 0]); expect(d[0].day).toBe('2026-12-21'); expect(d.findIndex((x) => x.today)).toBe(4) })
})
