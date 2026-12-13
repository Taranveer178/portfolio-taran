import { Buffer } from 'node:buffer'
import { existsSync, readFileSync } from 'node:fs'
import { cwd, env as processEnv } from 'node:process'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { onRequest as handleContact } from './functions/api/contact.js'

const readLocalVariables = () => {
  const filePath = resolve(cwd(), '.dev.vars')
  if (!existsSync(filePath)) return { ...processEnv }

  const fileVariables = Object.fromEntries(
    readFileSync(filePath, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const separator = line.indexOf('=')
        if (separator < 1) {
          throw new Error('Invalid .dev.vars entry. Expected KEY=value.')
        }

        const name = line.slice(0, separator).trim()
        let value = line.slice(separator + 1).trim()
        if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1)
        }
        return [name, value]
      }),
  )

  return { ...fileVariables, ...processEnv }
}

const localContactFunction = (env) => ({
  name: 'local-contact-function',
  configureServer(server) {
    server.middlewares.use('/api/contact', async (request, response) => {
      const chunks = []
      let size = 0

      try {
        for await (const chunk of request) {
          size += chunk.length
          if (size > 8192) {
            response.statusCode = 413
            response.end(JSON.stringify({ error: 'The submitted form is too large.' }))
            return
          }
          chunks.push(chunk)
        }

        const headers = new Headers()
        const contentType = request.headers['content-type']
        if (typeof contentType === 'string') {
          headers.set('Content-Type', contentType)
        }

        const webRequest = new Request(
          new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`),
          {
            method: request.method,
            headers,
            body: ['GET', 'HEAD'].includes(request.method || '')
              ? undefined
              : Buffer.concat(chunks),
          },
        )
        const result = await handleContact({ request: webRequest, env })
        response.statusCode = result.status
        result.headers.forEach((value, name) => response.setHeader(name, value))
        response.end(Buffer.from(await result.arrayBuffer()))
      } catch (error) {
        console.error('Local contact function failed:', error)
        if (!response.headersSent) {
          response.statusCode = 500
          response.setHeader('Content-Type', 'application/json; charset=utf-8')
          response.end(JSON.stringify({ error: 'Unable to process the contact form.' }))
        }
      }
    })
  },
})

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    ...(command === 'serve' ? [localContactFunction(readLocalVariables())] : []),
  ],
}))
