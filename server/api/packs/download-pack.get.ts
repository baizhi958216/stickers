import { promises as fs } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { normalizePackName } from '~/utils/emoji'

const execFileAsync = promisify(execFile)

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)
  const pack = normalizePackName(String(query.pack || ''))

  const fixedZipPath = join(config.emojiRoot, `${pack}.zip`)
  try {
    const stat = await fs.stat(fixedZipPath)
    if (stat.isFile()) {
      const buffer = await fs.readFile(fixedZipPath)
      setHeader(event, 'Content-Type', 'application/zip')
      setHeader(event, 'Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(`${pack}.zip`)}`)
      return buffer
    }
  } catch {
    // Fallback to runtime zip generation below.
  }

  const packDir = join(config.emojiRoot, pack)
  try {
    const dirStat = await fs.stat(packDir)
    if (!dirStat.isDirectory()) {
      throw new Error('not dir')
    }
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Pack not found' })
  }

  const outPath = join(tmpdir(), `${pack}-${randomUUID()}.zip`)

  try {
    await execFileAsync('zip', ['-r', '-q', outPath, pack], {
      cwd: config.emojiRoot,
      maxBuffer: 10 * 1024 * 1024
    })
    const buffer = await fs.readFile(outPath)
    setHeader(event, 'Content-Type', 'application/zip')
    setHeader(event, 'Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(`${pack}.zip`)}`)
    return buffer
  } catch {
    throw createError({
      statusCode: 500,
      statusMessage: 'Unable to create zip archive. Please install zip command or provide prebuilt .zip.'
    })
  } finally {
    await fs.rm(outPath, { force: true })
  }
})
