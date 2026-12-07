import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'local-campaign-pages',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const [pathname, query] = (req.url ?? '').split('?')
          if (/^(?:\/mba-ida)?\/(?:aniversario|matricula)$/.test(pathname)) {
            res.writeHead(302, { Location: `${pathname}/${query ? `?${query}` : ''}` })
            res.end()
            return
          }
          if (/^(?:\/mba-ida)?\/(?:aniversario|matricula)\/$/.test(pathname)) {
            req.url = `${pathname}index.html${query ? `?${query}` : ''}`
          }
          next()
        })
      },
    },
  ],
  base: '/mba-ida/',
})
