import { promises as fs } from 'node:fs'
import { join } from 'node:path'
import { contentTypeByExt, normalizeFileName, normalizePackName } from '~/utils/emoji'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const query = getQuery(event)
  const pack = normalizePackName(String(query.pack || ''))
  const file = normalizeFileName(String(query.file || ''))
  const fullPath = join(config.emojiRoot, pack, file)

  try {
    const stat = await fs.stat(fullPath)
    if (!stat.isFile()) {
      throw new Error('not file')
    }

    const buffer = await fs.readFile(fullPath)
    setHeader(event, 'Content-Type', contentTypeByExt(file))
    setHeader(event, 'Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent(file)}`)
    return buffer
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'File not found' })
  }
})
