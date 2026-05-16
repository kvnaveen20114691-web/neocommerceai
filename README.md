# NeoCommerce AI

A futuristic e-commerce application built with React.js, Vite, React Router, Tailwind CSS, React Context, local demo checkout, JWT-style cookies, localStorage, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

Login creates a frontend JWT-style cookie named `neo_auth_token`, and React hydrates the user from that cookie on refresh. Demo users and password hashes are stored in browser `localStorage` under `neo-users`.

## Architecture

```text
src/
  assets/           Static design data and architecture notes
  components/       Reusable app shell, UI, product, and layout components
  context/          React Context and reducer state management
  data/             Sample catalog and seed data
  hooks/            Shared hooks
  pages/            Route-level pages
  routes/           ProtectedRoute and AdminRoute wrappers
  services/         Local auth, checkout, orders, SEO helpers
  styles/           Global Tailwind CSS
  utils/            Pure utility functions
```

## Deployment

1. Add production environment variables to your host if needed.
2. Run `npm run build`.
3. Deploy `dist/` to Vercel, Netlify, or Cloudflare Pages.
