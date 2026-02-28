<script setup lang="ts">
defineProps<{
  name: string
  count: number
  cover: string
  zipExists: boolean
}>()
</script>

<template>
  <NuxtLink
    :to="`/packs/${encodeURIComponent(name)}`"
    class="group sticker-panel block p-3 transition-all hover:border-accent hover:-translate-y-[1px]"
  >
    <div class="sticker-grid border border-border rounded-[8px] p-2">
      <div class="aspect-square bg-page overflow-hidden border border-border rounded-[8px]">
        <img
          :src="`/api/packs/asset?pack=${encodeURIComponent(name)}&file=${encodeURIComponent(cover)}`"
          :alt="name"
          class="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
          loading="lazy"
        >
      </div>
    </div>

    <div class="mt-3 flex items-start justify-between gap-2">
      <div class="min-w-0">
        <h2 class="truncate text-[14px] md:text-[15px] font-700">{{ name }}</h2>
        <p class="mt-1 text-[12px] text-muted">{{ count }} 张表情</p>
      </div>
      <span class="shrink-0 px-2 py-0.5 text-[11px] soft-chip">
        {{ zipExists ? 'ZIP' : '动态打包' }}
      </span>
    </div>

    <div class="mt-3 inline-flex items-center gap-1.5 text-[12px] text-accent">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[14px] w-[14px]">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
      <span>打开贴纸包</span>
    </div>
  </NuxtLink>
</template>
