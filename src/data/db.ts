import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Article, Attempt, Body, Card, CardState, Collection, ContentRequest, Question, Reading, ReviewEvent, StudyEvent } from '../domain/schema.ts'

// Conteúdo editorial (articles, bodies, cards, questions) fica separado do estado pessoal.
export interface HarveyDB extends DBSchema {
  articles: { key: string; value: Article }; bodies: { key: string; value: Body }; cards: { key: string; value: Card }; questions: { key: string; value: Question }
  readings: { key: string; value: Reading }; collections: { key: string; value: Collection }; cardStates: { key: string; value: CardState }
  reviewEvents: { key: string; value: ReviewEvent }; studyEvents: { key: string; value: StudyEvent }; requests: { key: string; value: ContentRequest }
  attempts: { key: string; value: Attempt }; kv: { key: string; value: unknown }
}
export const STORES = ['articles', 'bodies', 'cards', 'questions', 'readings', 'collections', 'cardStates', 'reviewEvents', 'studyEvents', 'requests', 'attempts', 'kv'] as const
export type StoreName = (typeof STORES)[number]
export const KEY_PATH: Record<Exclude<StoreName, 'kv'>, string> = {
  articles: 'id', bodies: 'articleId', cards: 'id', questions: 'id', readings: 'articleId', collections: 'id', cardStates: 'cardId',
  reviewEvents: 'id', studyEvents: 'id', requests: 'id', attempts: 'id',
}
export type DB = IDBPDatabase<HarveyDB>
export const openHarvey = (name = 'harvey') => openDB<HarveyDB>(name, 1, {
  upgrade(db, from) {
    // Novas versões entram como `if (from < 2) {...}`, sem recriar o que já existe.
    if (from < 1) for (const s of STORES) s === 'kv' ? db.createObjectStore('kv') : db.createObjectStore(s, { keyPath: KEY_PATH[s] as never })
  },
  blocking(_c, _b, e) { (e.target as IDBDatabase).close() },
})
