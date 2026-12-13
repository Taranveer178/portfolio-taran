# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form delivery

The contact form sends submissions through the Cloudflare Pages Function at
`/api/contact`. The Resend API key is only used server-side and is never bundled
into the browser app.

For Cloudflare Pages, use `npm run build` as the build command and `dist` as the
build output directory. Set these variables in the Pages project settings:

- `RESEND_API_KEY`: a Resend API key (keep this secret)
- `CONTACT_TO_EMAIL`: the inbox that should receive inquiries
- `RESEND_FROM_EMAIL`: optional; defaults to Resend's onboarding sender for testing

Cloudflare Pages Functions are covered by the Workers Free plan quota, subject
to its daily request limit.

For local browser testing, create `.env.local` in the repository root with
`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and optionally `RESEND_FROM_EMAIL`, then
run `npm run dev`. The Vite development server sends the request to Resend; the
API key is not sent to the browser. Do not prefix it with `VITE_` or commit
`.env.local`. The `.dev.vars.example` file is a Wrangler example and its
placeholder value cannot send email.

Resend's onboarding sender is for testing to your verified account address;
configure a sender on a verified domain before sending to other recipients.
