<template>
  <div class="min-h-screen bg-page text-text">
    <header class="border-b border-border bg-page backdrop-blur">
      <div class="mx-auto max-w-6xl px-4 py-4 md:py-5 flex items-center justify-between gap-3">
        <NuxtLink to="/" class="min-w-0">
          <p class="text-[12px] uppercase tracking-[0.16em] text-muted">Sticker</p>
        </NuxtLink>

        <ThemeSwitch />
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 py-6 md:py-8">
      <NuxtPage />
    </main>
  </div>
</template>
<script lang="ts" setup>
useHead({
  title: 'Sticker'
})
</script>