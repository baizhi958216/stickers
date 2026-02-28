import { defineConfig,presetMini,presetTypography } from 'unocss'

export default defineConfig({
  presets: [
    presetMini(),
    presetTypography()
  ],
  theme: {
    colors: {
      page: 'var(--c-page)',
      text: 'var(--c-text)',
      muted: 'var(--c-muted)',
      border: 'var(--c-border)',
      panel: 'var(--c-panel)',
      accent: 'var(--c-accent)',
      accentSoft: 'var(--c-accent-soft)',
      accent2: 'var(--c-accent-2)',
      pageSoft: 'var(--c-page-soft)'
    }
  }
})