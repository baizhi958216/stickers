<script setup lang="ts">
import { computed } from 'vue'

type PackDetail = {
  pack: string
  files: string[]
  count: number
}

const route = useRoute()
const packName = computed(() => String(route.params.name || ''))

const { data, pending, error } = await useFetch<PackDetail>(() => `/api/packs/${encodeURIComponent(packName.value)}`)

function fileAssetUrl(file: string) {
  return `/api/packs/asset?pack=${encodeURIComponent(packName.value)}&file=${encodeURIComponent(file)}`
}

function fileDownloadUrl(file: string) {
  return `/api/packs/download-file?pack=${encodeURIComponent(packName.value)}&file=${encodeURIComponent(file)}`
}

const packDownloadUrl = computed(() => `/api/packs/download-pack?pack=${encodeURIComponent(packName.value)}`)

const isPackaging = ref(false)
const progressPercent = ref<number | null>(null)
const packError = ref('')

function triggerBrowserDownload(blob: Blob) {
  const filename = `${packName.value || 'pack'}.zip`
  const objectUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = filename
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(objectUrl)
}

async function downloadPackWithProgress() {
  if (isPackaging.value) {
    return
  }

  isPackaging.value = true
  progressPercent.value = null
  packError.value = ''

  try {
    const blob = await new Promise<Blob>((resolve, reject) => {
      const xhr = new XMLHttpRequest()
      xhr.open('GET', packDownloadUrl.value, true)
      xhr.responseType = 'blob'

      xhr.onprogress = (event) => {
        if (!event.lengthComputable) {
          progressPercent.value = null
          return
        }

        const percent = Math.min(100, Math.round((event.loaded / event.total) * 100))
        progressPercent.value = percent
      }

      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          progressPercent.value = 100
          resolve(xhr.response)
          return
        }
        reject(new Error(`下载失败（HTTP ${xhr.status}）`))
      }

      xhr.onerror = () => {
        reject(new Error('下载失败，请稍后重试'))
      }

      xhr.send()
    })

    triggerBrowserDownload(blob)
  } catch (err: unknown) {
    packError.value = err instanceof Error ? err.message : '下载失败，请稍后重试'
  } finally {
    isPackaging.value = false
  }
}
</script>

<template>
  <section>
    <div class="sticker-panel p-4 md:p-5">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
          <NuxtLink to="/" class="inline-flex items-center gap-1 text-[13px] text-muted hover:text-accent">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[14px] w-[14px]">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>返回首页</span>
          </NuxtLink>
          <h2 class="mt-2 text-[22px] md:text-[26px] font-700 truncate">{{ packName }}</h2>
          <p class="mt-1 text-[13px] text-muted">共 {{ data?.count || 0 }} 张</p>
        </div>

        <div :class="isPackaging?'min-w-[220px]':''">
          <button
            v-if="!isPackaging"
            type="button"
            class="icon-btn primary inline-flex items-center gap-1.5 px-3 py-2 text-[13px] whitespace-nowrap"
            @click="downloadPackWithProgress"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M12 3v12M7 10l5 5 5-5M4 19h16" />
            </svg>
            <span>下载整套 ZIP</span>
          </button>

          <div v-else class="rounded-[10px] border border-border bg-pageSoft px-3 py-3">
            <div class="h-[6px] w-full overflow-hidden rounded-full bg-card">
              <div
                class="h-full rounded-full bg-accent transition-all duration-200"
                :class="{ 'animate-pulse w-[45%]': progressPercent === null }"
                :style="progressPercent !== null ? { width: `${progressPercent}%` } : undefined"
              />
            </div>
          </div>

          <p v-if="packError" class="mt-1 text-[12px] text-red-500">{{ packError }}</p>
        </div>
      </div>
    </div>

    <div v-if="pending" class="sticker-panel mt-4 p-4 text-[14px] text-muted">
      正在加载预览...
    </div>

    <div v-else-if="error" class="sticker-panel mt-4 p-4 text-[14px] text-red-500">
      加载失败：{{ error.message }}
    </div>

    <div v-else-if="!data?.files?.length" class="sticker-panel mt-4 p-4 text-[14px] text-muted">
      该表情包没有可预览图片。
    </div>

    <div v-else class="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
      <article
        v-for="file in data.files"
        :key="file"
        class="sticker-panel p-2"
      >
        <div class="aspect-square border border-border bg-pageSoft rounded-[8px] overflow-hidden">
          <img
            :src="fileAssetUrl(file)"
            :alt="file"
            class="h-full w-full object-contain"
            loading="lazy"
          >
        </div>

        <div class="mt-2 flex items-center justify-between gap-2">
          <span class="truncate text-[11px] text-muted" :title="file">{{ file }}</span>
          <a
            :href="fileDownloadUrl(file)"
            class="icon-btn inline-flex shrink-0 items-center gap-1 px-2 py-1 text-[11px]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[12px] w-[12px]">
              <path d="M12 4v10M8 10l4 4 4-4M5 19h14" />
            </svg>
            <span>下载</span>
          </a>
        </div>
      </article>
    </div>
  </section>
</template>
