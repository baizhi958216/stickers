import { getPackImageFiles, normalizePackName } from '~/utils/emoji'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const rawName = getRouterParam(event, 'name') || ''
  const pack = normalizePackName(rawName)

  try {
    const files = await getPackImageFiles(config.emojiRoot, pack)
    return {
      pack,
      files,
      count: files.length
    }
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Pack not found' })
  }
})
