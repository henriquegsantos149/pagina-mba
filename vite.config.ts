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
          const [pathname] = (req.url ?? '').split('?')
          if (/^(?:\/mba-ida)?\/(?:aniversario|matricula)(?:\/|\/index\.html)?$/.test(pathname)) {
            res.writeHead(302, { Location: 'https://ambientalpro.com.br/' })
            res.end()
            return
          }
          next()
        })
      },
    },
  ],
  base: '/mba-ida/',
})
