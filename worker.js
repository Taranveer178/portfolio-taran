import { onRequest as handleContact } from './functions/api/contact.js'

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/contact' || pathname === '/api/contact/') {
      return handleContact({ request, env })
    }

    return env.ASSETS.fetch(request)
  },
}
