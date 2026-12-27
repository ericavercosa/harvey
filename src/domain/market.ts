import { z } from 'zod'
import { dayKey } from './dates.ts'

// Fontes públicas, sem chave: Banco Central (câmbio PTAX e séries SGS) e B3 (Ibovespa, com atraso).
const quote = z.object({ value: z.number().positive(), change: z.number().nullable(), at: z.string() }) // at: horário de Brasília, AAAA-MM-DDTHH:MM
const index = z.object({ month: z.number(), year: z.number(), ref: z.string().regex(/^\d{4}-\d{2}$/) })
export const marketSchema = z.object({ usd: quote.optional(), eur: quote.optional(), ibov: quote.optional(), incc: index.optional(), ipca: index.optional() })
export type Quote = z.infer<typeof quote>; export type PriceIndex = z.infer<typeof index>; export type Market = z.infer<typeof marketSchema>

const SGS = 'https://api.bcb.gov.br/dados/serie/bcdata.sgs.'
export const sgsUrl = (series: number, n: number) => `${SGS}${series}/dados/ultimos/${n}?formato=json`
export function ptaxUrl(currency: 'USD' | 'EUR', now: Date) {
  const us = (d: Date) => { const [y, m, x] = dayKey(d).split('-'); return `${m}-${x}-${y}` }
  const from = new Date(now); from.setDate(from.getDate() - 12) // cobre feriados prolongados
  return `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/CotacaoMoedaPeriodo(moeda=@m,dataInicial=@i,dataFinalCotacao=@f)?@m='${currency}'&@i='${us(from)}'&@f='${us(now)}'&$orderby=dataHoraCotacao%20desc&$format=json`
}
export const IBOV_URL = 'https://cotacao.b3.com.br/mds/api/v1/DailyFluctuationHistory/IBOV'

const ptax = z.object({ value: z.array(z.object({ cotacaoVenda: z.number(), dataHoraCotacao: z.string(), tipoBoletim: z.string() })).min(1) })
/** Último boletim, comparado ao fechamento do dia útil anterior. */
export function parsePtax(raw: unknown): Quote {
  const rows = [...ptax.parse(raw).value].sort((a, b) => b.dataHoraCotacao.localeCompare(a.dataHoraCotacao)); const last = rows[0]
  const before = rows.find((r) => r.dataHoraCotacao.slice(0, 10) < last.dataHoraCotacao.slice(0, 10) && r.tipoBoletim.startsWith('Fechamento'))
  return quote.parse({ value: last.cotacaoVenda, change: before ? (last.cotacaoVenda / before.cotacaoVenda - 1) * 100 : null, at: last.dataHoraCotacao.slice(0, 16).replace(' ', 'T') })
}
const b3 = z.object({ TradgFlr: z.object({ date: z.string(), scty: z.object({ lstQtn: z.array(z.object({ closPric: z.number(), dtTm: z.string(), prcFlcn: z.number() })).min(1) }) }) })
export function parseIbov(raw: unknown): Quote { const { date, scty } = b3.parse(raw).TradgFlr; const q = scty.lstQtn.at(-1)!; return quote.parse({ value: q.closPric, change: q.prcFlcn, at: `${date}T${q.dtTm.slice(0, 5)}` }) }

const sgs = z.array(z.object({ data: z.string().regex(/^\d{2}\/\d{2}\/\d{4}$/), valor: z.string() })).min(1)
const series = (raw: unknown) => sgs.parse(raw).map((r) => { const [, m, y] = r.data.split('/'); return { ref: `${y}-${m}`, v: Number(r.valor) } }).sort((a, b) => a.ref.localeCompare(b.ref))
const ordinal = (ref: string) => Number(ref.slice(0, 4)) * 12 + Number(ref.slice(5))
/** Acumula 12 variações mensais seguidas. Com mês faltando, não mostra um número errado. */
export function parseMonthly(raw: unknown): PriceIndex {
  const s = series(raw).slice(-12)
  if (s.length !== 12 || ordinal(s[11].ref) - ordinal(s[0].ref) !== 11) throw new Error('Série incompleta')
  return index.parse({ month: s[11].v, year: (s.reduce((p, x) => p * (1 + x.v / 100), 1) - 1) * 100, ref: s[11].ref })
}

const n2 = (v: number) => v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const formatPct = (v: number, sign = false) => { const t = n2(Math.abs(v)); return `${t === '0,00' ? '' : v < 0 ? '−' : sign ? '+' : ''}${t}%` }
export const formatMoney = (v: number) => `R$ ${n2(v)}`
export const formatPoints = (v: number) => Math.round(v).toLocaleString('pt-BR')
