# Meme Marketplace

A fake e-commerce site for buying memes.

## What it does

- Browse memes from the imgflip API
- Filter by category, search, sort by rating/name/size
- Add memes to cart (prices based on rating)
- Dark/light mode
- Infinite scroll
- Mock login (no real auth, just localStorage)

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion for animations
- Zod for form validation

## Running it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Login

Any username (3+ chars) and password (5+ chars) works. It's fake auth - just stores a flag in localStorage.

## Project structure

```
src/
├── app/           # routes (login, dashboard, memes, cart)
├── components/    # UI components
├── context/       # cart, auth, memes state
├── hooks/         # useFetch, useLocalStorage, useDebounce
├── lib/           # utils, zod schemas
└── types/         # TypeScript types
```

