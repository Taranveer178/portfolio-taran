import { Buffer } from 'node:buffer'
import { cwd } from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const jsonResponse = (response, status, body) => {
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  response.end(JSON.stringify(body))
}

const localContactApi = (env) => ({
  name: 'local-contact-api',
  configureServer(server) {
    server.middlewares.use('/api/contact', async (request, response) => {
      if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST')
        jsonResponse(response, 405, { error: 'Method not allowed.' })
        return
      }

      let body
      try {
        let rawBody = ''
        for await (const chunk of request) {
          rawBody += chunk
          if (Buffer.byteLength(rawBody) > 8192) {
            jsonResponse(response, 413, { error: 'The submitted form is too large.' })
            return
          }
        }
        body = JSON.parse(rawBody)
      } catch {
        jsonResponse(response, 400, { error: 'Please submit a valid form.' })
        return
      }

      const { name, email, topic, message } = body || {}
      if (
        typeof name !== 'string' ||
        !name.trim() ||
        name.length > 120 ||
        typeof email !== 'string' ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        email.length > 254 ||
        typeof topic !== 'string' ||
        topic.length > 100 ||
        typeof message !== 'string' ||
        !message.trim() ||
        message.length > 5000
      ) {
        jsonResponse(response, 400, { error: 'Please check the form fields and try again.' })
        return
      }

      if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) {
        jsonResponse(response, 500, {
          error: 'Set RESEND_API_KEY and CONTACT_TO_EMAIL in .env.local to test the form.',
        })
        return
      }

      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>',
            to: [env.CONTACT_TO_EMAIL],
            reply_to: email.trim(),
            subject: `Portfolio inquiry: ${topic.trim()}`,
            text: `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic.trim()}\n\n${message.trim()}`,
          }),
        })

        if (!resendResponse.ok) {
          const error = await resendResponse.json().catch(() => ({}))
          jsonResponse(response, 502, {
            error: error.message || 'Email delivery failed. Please try again later.',
          })
          return
        }

        jsonResponse(response, 200, { sent: true })
      } catch (error) {
        console.error('Local Resend request failed:', error)
        jsonResponse(response, 502, {
          error: 'Email delivery is temporarily unavailable. Please try again later.',
        })
      }
    })
  },
})

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
      localContactApi(env),
    ],
  }
})