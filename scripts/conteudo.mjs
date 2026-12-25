// Monta e valida os pacotes de editorial/ em public/content/. Uso: npm run conteudo
import { readdir, mkdir, writeFile, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { packageSchema } from '../src/domain/schema.ts'

const root = path.resolve(import.meta.dirname, '..'); const src = path.join(root, 'editorial'); const out = path.join(root, 'public/content')
const words = (s) => s.replace(/\[\[|\]\]/g, '').split(/\s+/).filter(Boolean).length
const load = async (f) => (await import(pathToFileURL(f).href)).default
const problems = []; const media = path.join(root, 'public/media')
await mkdir(out, { recursive: true })
const packages = []; const seen = new Map(); const allRelated = []
for (const dir of (await readdir(src, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort()) {
  const base = path.join(src, dir); const info = JSON.parse(await readFile(path.join(base, 'pacote.json'), 'utf8'))
  const files = (await readdir(base)).filter((f) => f.endsWith('.mjs') && f !== 'diagnostico.mjs').sort()
  const drafts = (await Promise.all(files.map((f) => load(path.join(base, f))))).flat()
  const questions = existsSync(path.join(base, 'diagnostico.mjs')) ? await load(path.join(base, 'diagnostico.mjs')) : []
  // fotos.json é gerado por `npm run fotos`, com autoria e licença lidas do Wikimedia Commons.
  const photos = existsSync(path.join(base, 'fotos.json')) ? JSON.parse(await readFile(path.join(base, 'fotos.json'), 'utf8')) : {}
  for (const [k, p] of Object.entries(photos)) { if (!drafts.some((d) => d.id === k)) problems.push(`${dir}: foto de artigo inexistente ${k}`); if (!existsSync(path.join(media, p.file))) problems.push(`${dir}: arquivo de foto ausente ${p.file}`) }
  const articles = drafts.map((d) => {
    const { sections, conversationHook, glossaryTerms = [], timelineEvents = [], cards = [], sources, version = 1, ...meta } = d
    const text = sections.flatMap((s) => [s.heading, ...s.paragraphs]).join(' ')
    const where = `${dir}/${d.id}`
    const marked = [...text.matchAll(/\[\[(.+?)\]\]/g)].map((m) => m[1])
    for (const m of marked) if (!glossaryTerms.some((g) => g.term === m)) problems.push(`${where}: [[${m}]] não está no glossário`)
    for (const g of glossaryTerms) if (!marked.includes(g.term)) problems.push(`${where}: "${g.term}" está no glossário, mas não foi marcado no texto`)
    for (const t of timelineEvents) if (!sources.some((s) => s.id === t.sourceId)) problems.push(`${where}: cronologia cita fonte inexistente ${t.sourceId}`)
    if (d.type === 'current_affairs' && !d.eventAt) problems.push(`${where}: atualidade sem eventAt`)
    if (!cards.length) problems.push(`${where}: sem cartões`)
    if ((seen.get(d.id) ?? 0) >= version) problems.push(`${where}: id repetido sem aumentar version`)
    if (seen.has(d.id) && !meta.corrections?.length) problems.push(`${where}: nova versão sem registro em corrections`)
    seen.set(d.id, version); allRelated.push([where, meta.relatedIds ?? []])
    return {
      ...meta, version, image: photos[d.id], relatedIds: meta.relatedIds ?? [], publishedAt: meta.publishedAt ?? info.generatedAt, updatedAt: info.generatedAt,
      sources: sources.map((s) => ({ consultedAt: info.consultedAt, ...s })), summaryWords: words(d.summary), fullWords: words(d.summary) + words(text) + words(conversationHook ?? ''),
      body: { articleId: d.id, sections, conversationHook, glossaryTerms, timelineEvents },
      cards: cards.map((c, i) => ({ id: `${d.id}--${i + 1}`, articleId: d.id, articleVersion: version, question: c.q, answer: c.a, sourceId: sources[0].id })),
    }
  })
  const pack = packageSchema.safeParse({ schemaVersion: 1, packageId: dir, title: info.title, generatedAt: info.generatedAt, articles, questions })
  if (!pack.success) { for (const i of pack.error.issues) problems.push(`${dir}: ${i.path.join('.')} ${i.message}`); continue }
  for (const q of questions) if (!seen.has(q.articleId)) problems.push(`${dir}: pergunta ${q.id} aponta para artigo inexistente`)
  await writeFile(path.join(out, `${dir}.json`), JSON.stringify(pack.data))
  packages.push({ id: dir, file: `${dir}.json`, generatedAt: info.generatedAt })
  const kinds = articles.filter((a) => a.type === 'current_affairs').length
  console.log(`${dir}: ${articles.length} artigos (${kinds} atualidades), ${articles.reduce((n, a) => n + a.cards.length, 0)} cartões, ${questions.length} perguntas, ${new Set(articles.flatMap((a) => a.categoryIds[0])).size} categorias principais`)
}
for (const [where, ids] of allRelated) for (const r of ids) if (!seen.has(r)) problems.push(`${where}: relacionado inexistente ${r}`)
if (problems.length) { console.error('\nPacote recusado:\n- ' + problems.join('\n- ')); process.exit(1) }
await writeFile(path.join(out, 'index.json'), JSON.stringify({ schemaVersion: 1, packages }))
