# BrightWeb - Single Page Application

A clean, responsive Single Page Application built with **React**, **Vite**, **React Router**, and **Context API**.

## Features

- Zero-reload client-side routing (`Home`, `About`, `Services`, `Contact`, and `404`)
- Shared state across pages with React Context + `localStorage` persistence:
  - Light / dark mode toggle
  - Selected services quote builder (syncs across Home, Services, Navbar badge, and Contact)
  - Saved sent-message history
- Category filtering and live search on the Services page
- Per-field form validation on the Contact page
- SPA fallback configs included for both **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml` & `public/_redirects`)

## Run Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

This generates the production bundle in the `dist/` folder.
