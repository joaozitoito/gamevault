import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// A Vercel informa o domínio de produção no build; og:image precisa de URL absoluta.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
const site = host ? `https://${host}` : ''

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'marolada',
      transformIndexHtml: (html) => html.replaceAll('__SITE__', site),
      closeBundle() {
        const pend = readFileSync('src/config.ts', 'utf8').match(/\[[A-ZÇÃÕÁÉÍÓÚ_ ]{4,}\]/g)
        if (pend) console.warn(`\nFalta preencher em src/config.ts: ${[...new Set(pend)].join(', ')}\n`)
      },
    },
  ],
})
