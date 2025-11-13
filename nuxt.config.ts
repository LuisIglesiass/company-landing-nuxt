import { fileURLToPath } from 'node:url'

const GLOBAL_CSS = fileURLToPath(new URL('./assets/styles/main.css', import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  components: true,
  css: [GLOBAL_CSS],
  postcss: {
    plugins: {
      'autoprefixer': {},
      'postcss-nesting': {},
    },
  },
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap' },
      ],
    },
  },
})
