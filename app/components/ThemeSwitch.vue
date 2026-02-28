<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mode = ref<'light' | 'dark'>('light')

function apply(next: 'light' | 'dark') {
  mode.value = next
  const el = document.documentElement
  el.classList.toggle('dark', next === 'dark')
  localStorage.setItem('emoji-theme', next)
}

function toggleTheme() {
  apply(mode.value === 'dark' ? 'light' : 'dark')
}

onMounted(() => {
  const stored = localStorage.getItem('emoji-theme')
  if (stored === 'dark' || stored === 'light') {
    apply(stored)
    return
  }
  apply(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
})
</script>

<template>
  <button
    type="button"
    class="relative h-[34px] w-[78px] b-none rounded-full bg-panel p-[3px] transition-colors hover:border-accent"
    :aria-label="mode === 'dark' ? '切换浅色模式' : '切换深色模式'"
    @click="toggleTheme"
  >
    <span
      class="absolute top-[3px] h-[26px] w-[34px] rounded-full bg-accentSoft border border-border transition-all duration-300"
      :class="mode === 'dark' ? 'left-[40px]' : 'left-[3px]'"
    />

    <span class="relative z-[2] flex h-full items-center justify-between px-[8px] text-muted">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[14px] w-[14px]">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="h-[14px] w-[14px]">
        <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" />
      </svg>
    </span>
  </button>
</template>
