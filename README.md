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

The site deploys as the Cloudflare Worker `taran`. `worker.js` serves the Vite
assets and routes `/api/contact` to the Resend handler. The API key remains
server-side.

The Cloudflare build command is `npm run build`; `wrangler.jsonc` configures
`dist` as the static assets directory for the existing `npx wrangler deploy`
deployment command. It also sets `keep_vars` so Wrangler deployments retain
variables configured in the Cloudflare dashboard.

In Cloudflare Workers & Pages, open Worker `taran` and add these under
**Settings > Variables and Secrets** for the Production environment:

- `RESEND_API_KEY`: add as a secret
- `CONTACT_TO_EMAIL`: the inbox that should receive inquiries
- `RESEND_FROM_EMAIL`: optional; defaults to Resend's onboarding sender for testing


These are runtime variables available to the Worker as `env.*`. Do not use a
`VITE_` prefix or configure the key only as a build-time variable. Resend's
onboarding sender is for testing to your verified account address; configure a
sender on a verified domain before sending to other recipients.
Keep the API key as a Cloudflare secret; do not put its value in `wrangler.jsonc`
or commit it to the repository.

For local development, set the same variables in the ignored `.dev.vars` file
and run `npm run dev`. The Vite server invokes the same handler locally, keeping
the API key server-side.
