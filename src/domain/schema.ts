import { z } from 'zod'
import { CATEGORIES, SERIES } from './taxonomy.ts'

const id = z.string().min(1).max(120)
const url = z.string().regex(/^https?:\/\//, 'O endereço precisa começar com http ou https')
const instant = z.string().refine((s) => !Number.isNaN(Date.parse(s)), 'Data inválida')
const partialDate = z.string().regex(/^-?\d{4}(-\d{2}){0,2}$/, 'Data inválida')
const categoryId = z.string().refine((c) => CATEGORIES.some((k) => k.id === c), 'Categoria desconhecida')

export const sourceSchema = z.object({
  id, title: z.string().min(1), publisher: z.string().min(1), author: z.string().optional(), url,
  publicationDate: partialDate.optional(), consultedAt: partialDate,
  type: z.enum(['primaria', 'estudo', 'referencia', 'imprensa']), licenseNote: z.string().optional(),
})
export const cardSchema = z.object({ id, articleId: id, articleVersion: z.number().int().positive(), question: z.string().min(1), answer: z.string().min(1), sourceId: id.optional() })
export const correctionSchema = z.object({ date: partialDate, reason: z.string().min(1), material: z.boolean() })

export const bodySchema = z.object({
  articleId: id,
  sections: z.array(z.object({ heading: z.string(), paragraphs: z.array(z.string().min(1)).min(1) })).min(1),
  conversationHook: z.string().optional(),
  glossaryTerms: z.array(z.object({ term: z.string().min(1), definition: z.string().min(1) })),
  timelineEvents: z.array(z.object({ date: partialDate, label: z.string(), description: z.string(), approximate: z.boolean().optional(), sourceId: id })),
})
export const imageSchema = z.object({
  file: z.string().regex(/^[\w-]+\.webp$/), alt: z.string().min(1), caption: z.string().min(1), author: z.string().min(1), license: z.string().min(1), licenseUrl: url.optional(), sourceUrl: url,
})
export const metaSchema = z.object({
  id, version: z.number().int().positive(), title: z.string().min(1), categoryIds: z.array(categoryId).min(1), tags: z.array(z.string()),
  type: z.enum(['current_affairs', 'general']), series: z.string().refine((s) => s in SERIES, 'Série desconhecida').optional(),
  summary: z.string().min(1), sources: z.array(sourceSchema).min(1), publishedAt: instant, eventAt: partialDate.optional(), updatedAt: instant,
  verificationStatus: z.enum(['primaria', 'referencia']), relatedIds: z.array(id), summaryWords: z.number().int().positive(), fullWords: z.number().int().positive(),
  image: imageSchema.optional(), corrections: z.array(correctionSchema).default([]), isExample: z.boolean().default(false),
})
export const packageArticleSchema = metaSchema.extend({ body: bodySchema, cards: z.array(cardSchema).max(3) })
export const questionSchema = z.object({
  id, categoryId, articleId: id, prompt: z.string().min(1), options: z.array(z.string().min(1)).length(4),
  correctOption: z.number().int().min(0).max(3), explanation: z.string().min(1),
})
export const packageSchema = z.object({
  schemaVersion: z.literal(1), packageId: id, title: z.string(), generatedAt: instant,
  articles: z.array(packageArticleSchema), questions: z.array(questionSchema),
})
export const indexSchema = z.object({ schemaVersion: z.literal(1), packages: z.array(z.object({ id, file: z.string().regex(/^[\w.-]+\.json$/), generatedAt: instant })) })

export const radarSchema = z.object({
  schemaVersion: z.literal(1), generatedAt: instant,
  items: z.array(z.object({ id, title: z.string().min(1), url, source: z.string(), publishedAt: instant, categoryId: categoryId.optional(), alsoIn: z.array(z.object({ source: z.string(), url })) })),
  trends: z.object({ date: partialDate, method: z.string(), source: z.string(), sourceUrl: url, items: z.array(z.object({ title: z.string(), url, views: z.number(), ratio: z.number() })) }).nullable(),
  failures: z.array(z.string()),
})

// Estado pessoal
export const readingSchema = z.object({
  articleId: id, status: z.enum(['unread', 'reading', 'completed']), depth: z.enum(['summary', 'full']).optional(), known: z.boolean(), saved: z.boolean(),
  feedback: z.enum(['liked', 'not_interesting']).optional(), position: z.number().min(0).max(1).optional(), readAt: instant.optional(), downloadedAt: instant.optional(), updatedAt: instant,
})
export const collectionSchema = z.object({ id, title: z.string().min(1).max(80), articleIds: z.array(id), createdAt: instant, updatedAt: instant })
export const cardStateSchema = z.object({
  cardId: id, articleId: id, state: z.enum(['new', 'learning', 'review']), dueDay: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), intervalDays: z.number().min(0).max(180),
  addedAt: instant, lastReviewedAt: instant.optional(), needsCheck: z.boolean().optional(), updatedAt: instant,
})
export const ratingSchema = z.enum(['again', 'hard', 'good', 'easy'])
export const reviewEventSchema = z.object({ id, cardId: id, articleId: id, rating: ratingSchema, reviewedAt: instant, wasNew: z.boolean(), oldDueDay: z.string(), newDueDay: z.string(), intervalDays: z.number() })
export const studyEventSchema = z.object({ id, type: z.enum(['reading', 'review']), articleId: id.optional(), occurredAt: instant, activeSeconds: z.number().min(0) })
export const requestSchema = z.object({ id, query: z.string().min(1).max(200), status: z.enum(['queued', 'fulfilled', 'unavailable']), createdAt: instant, articleId: id.optional() })
export const attemptSchema = z.object({ id, startedAt: instant, completedAt: instant.optional(), answers: z.array(z.object({ questionId: id, option: z.number().int().min(-1).max(3) })) })
export const prefsSchema = z.object({
  schemaVersion: z.literal(1), priorityCategoryIds: z.array(categoryId), theme: z.enum(['system', 'light', 'dark']), language: z.literal('pt-BR'),
  newCardsPerDay: z.number().int().min(0).max(50), wordsPerMinute: z.number().int().min(80).max(600), autoDownload: z.boolean(), textSize: z.enum(['normal', 'large', 'larger']).default('normal'), onboardingCompleted: z.boolean(),
})
export const backupSchema = z.object({
  app: z.literal('harvey'), format: z.literal(1), exportedAt: instant,
  data: z.object({
    prefs: prefsSchema, articles: z.array(metaSchema.extend({ packageFile: z.string() })), bodies: z.array(bodySchema), cards: z.array(cardSchema), questions: z.array(questionSchema),
    readings: z.array(readingSchema), collections: z.array(collectionSchema), cardStates: z.array(cardStateSchema), reviewEvents: z.array(reviewEventSchema),
    studyEvents: z.array(studyEventSchema), requests: z.array(requestSchema), attempts: z.array(attemptSchema),
  }),
})

export type Article = z.infer<typeof metaSchema> & { packageFile: string }
export type Body = z.infer<typeof bodySchema>
export type Card = z.infer<typeof cardSchema>
export type Question = z.infer<typeof questionSchema>
export type DataPackage = z.infer<typeof packageSchema>
export type Radar = z.infer<typeof radarSchema>
export type Reading = z.infer<typeof readingSchema>
export type Collection = z.infer<typeof collectionSchema>
export type CardState = z.infer<typeof cardStateSchema>
export type Rating = z.infer<typeof ratingSchema>
export type ReviewEvent = z.infer<typeof reviewEventSchema>
export type StudyEvent = z.infer<typeof studyEventSchema>
export type ContentRequest = z.infer<typeof requestSchema>
export type Attempt = z.infer<typeof attemptSchema>
export type Prefs = z.infer<typeof prefsSchema>
export type Backup = z.infer<typeof backupSchema>
