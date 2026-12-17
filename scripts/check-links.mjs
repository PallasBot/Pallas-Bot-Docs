import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const base = '/Pallas-Bot-Docs/'
const distDir = path.join(repoRoot, 'src/.vitepress/dist')

function walk(dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walk(full))
    else if (entry.name.endsWith('.html')) files.push(full)
  }
  return files
}

function decode(value) {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, num) => String.fromCodePoint(Number(num)))
}

function decodeUrlPart(value) {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function pageKeys(rel) {
  const keys = new Set([rel])
  if (rel === 'index.html') {
    keys.add('')
  } else if (rel.endsWith('index.html')) {
    const dir = rel.slice(0, -'index.html'.length)
    keys.add(dir)
    keys.add(dir.replace(/\/$/, ''))
    keys.add(`${dir}index`)
  } else if (rel.endsWith('.html')) {
    keys.add(rel.slice(0, -'.html'.length))
  }
  return keys
}

if (!fs.existsSync(distDir)) {
  console.error(`dist not found: ${distDir}; run pnpm run docs:build first`)
  process.exit(1)
}

const pages = new Map()
const ids = new Map()
const documents = []

for (const file of walk(distDir)) {
  const rel = path.relative(distDir, file).split(path.sep).join('/')
  const html = fs.readFileSync(file, 'utf8')
  const pageIds = new Map()
  for (const match of html.matchAll(/\bid=(["'])(.*?)\1/g)) {
    pageIds.set(decode(match[2]), true)
  }
  for (const key of pageKeys(rel)) {
    pages.set(key, rel)
    ids.set(key, pageIds)
  }
  documents.push({ rel, html })
}

let checked = 0
const errors = []

for (const { rel, html } of documents) {
  const pageIds = ids.get(rel)
  for (const match of html.matchAll(/<a\b[^>]*\bhref=(["'])(.*?)\1/gi)) {
    const href = decode(match[2]).trim()
    if (!href || href.startsWith('//')) continue
    if (/^(?:https?:|mailto:|tel:|javascript:|data:)/i.test(href)) continue

    const [rawPath, rawFrag = ''] = href.split('#', 2)
    const frag = decodeUrlPart(rawFrag)
    let targetKey
    if (!rawPath) {
      targetKey = rel
    } else if (rawPath.startsWith(base)) {
      targetKey = decodeUrlPart(rawPath.slice(base.length))
    } else {
      continue
    }

    checked += 1
    const target = pages.get(targetKey) ?? pages.get(targetKey.replace(/\/$/, ''))
    if (!target) {
      errors.push(`${rel}: missing page for ${href}`)
      continue
    }
    if (frag) {
      const targetIds = ids.get(target)
      if (!targetIds?.has(frag)) {
        errors.push(`${rel}: missing anchor #${frag} in ${target} (${href})`)
      }
    }
    void pageIds
  }
}

if (errors.length) {
  console.error(`Found ${errors.length} broken internal link(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log(`Checked ${checked} internal links: OK`)
