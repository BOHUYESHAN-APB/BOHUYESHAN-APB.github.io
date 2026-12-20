#!/usr/bin/env node
/**
 * Refresh the lab page's version snapshot from canonical org repos.
 *
 * Sources:
 * - Linxira OS / Bio SDK: Linxira-OS.github.io/src/data/*.json
 * - Zeta: GitHub Releases API (latest)
 * - flygo: prepare_report.json + latest main commit
 *
 * Network failure never breaks a build: the last committed snapshot is reused.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const outPath = `${here}/../src/data/lab.generated.json`
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'bohuyeshan-lab-sync'
}
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
}

const SOURCES = {
  os: 'https://raw.githubusercontent.com/Linxira-OS/Linxira-OS.github.io/master/src/data/releases.json',
  bio: 'https://raw.githubusercontent.com/Linxira-OS/Linxira-OS.github.io/master/src/data/bio-sdk.json',
  zeta: 'https://api.github.com/repos/Linxira-OS/linxira-zeta/releases/latest',
  flygoReport: 'https://raw.githubusercontent.com/BOHUYESHAN-APB/flygo/main/prepare_report.json',
  flygoCommit: 'https://api.github.com/repos/BOHUYESHAN-APB/flygo/commits/main'
}

const execFileAsync = promisify(execFile)

async function getJson(url) {
  // curl follows redirects and works with the local proxy; Node fetch can fail
  // on Windows setups that only expose the proxy to the system stack.
  const args = ['-fsSL', '--max-time', '20', '-H', 'User-Agent: bohuyeshan-lab-sync', '-H', 'Accept: application/vnd.github+json']
  if (process.env.GITHUB_TOKEN) args.push('-H', `Authorization: Bearer ${process.env.GITHUB_TOKEN}`)
  args.push(url)
  const { stdout } = await execFileAsync('curl', args, { maxBuffer: 16 * 1024 * 1024 })
  return JSON.parse(stdout)
}

function fallbackSnapshot() {
  return {
    generatedAt: '2026-12-13T00:00:00.000Z',
    asOf: '2026-12-13',
    sources: SOURCES,
    os: { label: '2026.12.05', sizeHuman: '5.54 GB', filename: 'linxira-2026.12.05-x86_64.iso' },
    bio: { version: '1.1.5' },
    zeta: { tag: 'v1.5.27' },
    flygo: { neurons: 166700, edges: 25582938, commit: null }
  }
}

async function readPrevious() {
  try {
    return JSON.parse(await readFile(outPath, 'utf8'))
  } catch {
    return null
  }
}

const previous = await readPrevious()
const snapshot = previous ?? fallbackSnapshot()

try {
  const [os, bio, zeta, flygoReport, flygoCommit] = await Promise.all([
    getJson(SOURCES.os),
    getJson(SOURCES.bio),
    getJson(SOURCES.zeta),
    getJson(SOURCES.flygoReport),
    getJson(SOURCES.flygoCommit)
  ])

  snapshot.generatedAt = new Date().toISOString()
  snapshot.asOf = snapshot.generatedAt.slice(0, 10)
  snapshot.sources = SOURCES
  snapshot.os = {
    label: os.iso.label,
    sizeHuman: os.iso.sizeHuman,
    filename: os.iso.filename
  }
  snapshot.bio = { version: bio.version }
  snapshot.zeta = { tag: zeta.tag_name }
  snapshot.flygo = {
    neurons: flygoReport.neurons,
    edges: flygoReport.edges,
    commit: flygoCommit.sha.slice(0, 7)
  }
} catch (error) {
  console.warn(`[lab] sync failed, using previous snapshot: ${error.message}`)
}

await mkdir(dirname(outPath), { recursive: true })
await writeFile(outPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8')
console.log(`[lab] wrote ${outPath} (${snapshot.asOf})`)
