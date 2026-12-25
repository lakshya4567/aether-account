# Aether Account

The central account portal for Aether, built as a single Next.js application for deployment to Vercel.

## Architecture

- **Next.js App Router:** account portal UI and server-side routes in one project.
- **Logto:** hosted identity provider for registration, email verification, sign-in and SSO.
- **Vercel:** hosts the portal frontend and server-side functions together.

Logto remains a separate authentication service; no separate Vercel backend project is required.

## Local development

1. Install Node.js 22 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Fill in the Logto application values and a random cookie secret of at least 32 characters.
5. Run `npm run dev`.

## Required environment variables

- `LOGTO_APP_ID`: Logto Traditional web application ID.
- `LOGTO_APP_SECRET`: its confidential application secret. Never commit this value.
- `LOGTO_ENDPOINT`: currently `https://gely64.logto.app`.
- `LOGTO_COOKIE_SECRET`: random secret with at least 32 characters.
- `APP_URL`: the exact public Vercel deployment URL, without a trailing slash.

## Logto redirect configuration

For the production URL, configure:

- Redirect URI: `https://YOUR-VERCEL-DOMAIN/callback`
- Post sign-out redirect URI: `https://YOUR-VERCEL-DOMAIN`

For local development, also add:

- Redirect URI: `http://localhost:3000/callback`
- Post sign-out redirect URI: `http://localhost:3000`

## Security notes

- Keep the Logto application secret and cookie secret in Vercel Environment Variables.
- Never expose either secret through a `NEXT_PUBLIC_*` variable.
- Never commit `.env.local`.
- The Aether user ID is the stable Logto subject (`sub`) and should be used to link each app's own user records.
