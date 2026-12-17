import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import orderHandler from './api/orders/create.js'

const REMOVED_ROUTES = new Set([
  '/easy-setup-guide',
  '/easy-step-by-step-setup-guide',
  '/find-printer',
  '/set-up-your-printer',
  '/printer-setup-error'
])

function removedRoutesMiddleware(req, res, next) {
  const pathname = (req.url || '').split('?')[0].replace(/\/+$/, '') || '/'
  if (REMOVED_ROUTES.has(pathname)) {
    res.statusCode = 404
    res.setHeader('Content-Type', 'text/plain; charset=utf-8')
    res.end('404 Not Found')
    return
  }
  next()
}

// https://vite.dev/config/
export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'local-api-dev-server',
        configureServer(server) {
          server.middlewares.use(removedRoutesMiddleware)

          // Order creation endpoint (/api/orders/create)
          server.middlewares.use('/api/orders/create', async (req, res) => {
            let body = ''
            req.on('data', chunk => { body += chunk })
            req.on('end', async () => {
              try {
                req.body = body ? JSON.parse(body) : {}
              } catch (e) {
                req.body = {}
              }
              const mockRes = {
                setHeader: (name, val) => res.setHeader(name, val),
                status: (code) => {
                  res.statusCode = code
                  return mockRes
                },
                json: (data) => {
                  res.setHeader('Content-Type', 'application/json')
                  res.end(JSON.stringify(data))
                }
              }
              await orderHandler(req, mockRes)
            })
          })
        },
        configurePreviewServer(server) {
          server.middlewares.use(removedRoutesMiddleware)
        }
      }
    ]
  }
})
