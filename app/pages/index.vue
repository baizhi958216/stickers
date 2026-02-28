<script setup lang="ts">
type Pack = {
  name: string
  count: number
  cover: string
  zipExists: boolean
}

const { data, pending, error } = await useFetch<{ packs: Pack[] }>('/api/packs')
</script>

<template>
  <section>
    <div class="sticker-panel p-4 md:p-5">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p class="mt-2 text-[13px] md:text-[14px] text-muted">点击封面进入预览，支持单张下载和整套下载。</p>
        </div>
        <div class="soft-chip px-2.5 py-1 text-[12px]">{{ data?.packs?.length || 0 }} 个贴纸包</div>
      </div>
      <div class="cuteline mt-4 pt-4 text-[12px] text-muted">
        自动读取当前目录中包含图片文件的文件夹
      </div>
    </div>

    <div v-if="pending" class="sticker-panel mt-4 p-4 text-[14px] text-muted">
      正在加载表情包...
    </div>

    <div v-else-if="error" class="sticker-panel mt-4 p-4 text-[14px] text-red-500">
      加载失败：{{ error.message }}
    </div>

    <div v-else-if="!data?.packs?.length" class="sticker-panel mt-4 p-4 text-[14px] text-muted">
      当前目录没有识别到表情包文件夹。
    </div>

    <div v-else class="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      <PackCard
        v-for="pack in data.packs"
        :key="pack.name"
        :name="pack.name"
        :count="pack.count"
        :cover="pack.cover"
        :zip-exists="pack.zipExists"
      />
    </div>
  </section>
</template>
