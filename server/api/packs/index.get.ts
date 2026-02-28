import { listPacks } from '~/utils/emoji'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  return {
    packs: await listPacks(config.emojiRoot)
  }
})
