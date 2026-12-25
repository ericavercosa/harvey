// Busca as fotos listadas em editorial/<pacote>/fotos-pedido.json no Wikimedia Commons, confere a licença,
// converte para preto e branco (3:2) e grava autoria e licença em fotos.json. Uso: npm run fotos -- <pacote>
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const FREE = /^(public domain|pd|cc0|cc by(-sa)? \d)/i
const root = path.resolve(import.meta.dirname, '..'); const dir = process.argv[2]
if (!dir) { console.error('Informe a pasta do pacote, por exemplo: npm run fotos -- 2026-12-25-inicial'); process.exit(1) }
const base = path.join(root, 'editorial', dir); const media = path.join(root, 'public/media'); await mkdir(media, { recursive: true })
const wanted = JSON.parse(await readFile(path.join(base, 'fotos-pedido.json'), 'utf8')); const target = path.join(base, 'fotos.json')
const done = existsSync(target) ? JSON.parse(await readFile(target, 'utf8')) : {}
const headers = { 'user-agent': 'harvey-fotos/1.0' }; const sleep = (ms) => new Promise((r) => setTimeout(r, ms)); const problems = []
const polite = async (u) => { for (let k = 0; ; k++) { await sleep(900); const r = await fetch(u, { headers }); if (r.ok) return r; if (r.status !== 429 || k > 4) throw new Error(`HTTP ${r.status}`); await sleep(Math.min(60, Number(r.headers.get('retry-after')) || 10 * (k + 1)) * 1000) } }
const plain = (s = '') => s.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
for (const [id, w] of Object.entries(wanted)) {
  if (done[id]?.title === w.title && existsSync(path.join(media, done[id].file)) && !w.refazer) { Object.assign(done[id], { alt: w.alt, caption: w.caption, ...(w.author && { author: w.author }) }); continue }
  try {
    const q = new URLSearchParams({ action: 'query', format: 'json', titles: 'File:' + w.title, prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: 1280 })
    const info = Object.values((await (await polite('https://commons.wikimedia.org/w/api.php?' + q)).json()).query.pages)[0].imageinfo?.[0]; if (!info) throw new Error('arquivo não encontrado')
    const m = info.extmetadata; const license = plain(m.LicenseShortName?.value); if (!FREE.test(license)) throw new Error(`licença não aceita: ${license || 'desconhecida'}`)
    const author = (w.author ?? plain(m.Artist?.value) ?? '').slice(0, 90) || 'Autoria não informada'
    let img = sharp(Buffer.from(await (await polite(info.thumburl)).arrayBuffer())).rotate()
    const bytes = await img.resize(960, 640, { fit: 'cover', position: w.position ?? 'centre' }).grayscale().webp({ quality: 68 }).toBuffer()
    await writeFile(path.join(media, `${id}.webp`), bytes)
    done[id] = { file: `${id}.webp`, title: w.title, alt: w.alt, caption: w.caption, author, license: license === 'Public domain' ? 'domínio público' : license, licenseUrl: m.LicenseUrl?.value?.replace(/^http:/, 'https:') || undefined, sourceUrl: info.descriptionurl }
    console.log(`${id}: ${Math.round(bytes.length / 1024)} KB, ${author}, ${license}`)
  } catch (e) { problems.push(`${id}: ${e.message}`) }
  await writeFile(target, JSON.stringify(done, null, 2) + '\n')
}
for (const k of Object.keys(done)) if (!wanted[k]) delete done[k]
await writeFile(target, JSON.stringify(done, null, 2) + '\n')
if (problems.length) { console.error('Sem foto:\n- ' + problems.join('\n- ')); process.exit(1) }
