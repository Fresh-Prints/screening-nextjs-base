# Fresh Prints Engineering Challenge

A small Next.js (App Router + TypeScript) project that evaluates your ability to build a focused product surface end to end. The data lives entirely in memory under `src/data/index.ts`, so you do **not** need a database. Your goal is to expose an API for browsing “designs” and to build a `/designs` page that consumes it.

Use this repository during a live exercise or take-home—everything you need to get started is documented below.

---

## What You Will Build

- `GET /api/designs`: filter, paginate, and sort the design catalog.
- `POST /api/designs/favorite`: optimistically toggle a favorite count.
- `/designs` page: search, pagination, and favorite toggles with good UX + a clean abstraction layer (custom hook).

Stretch ideas are welcome (loading states, error UIs, tests), but the focus is on correctness, clarity, and UX polish.

---

## Tech Overview

- Framework: [Next.js 16 App Router](https://nextjs.org/docs/app)
- Language: TypeScript
- Styling: bring your own (basic CSS modules, Tailwind, etc. are all fine)
- Data: in-memory array at `src/data/index.ts`

Key entry points you will likely edit:

- `src/app/api/designs/route.ts` (GET handler you create)
- `src/app/api/designs/favorite/route.ts` (POST handler you create)
- `src/app/designs/page.tsx` (page you build)
- `src/hooks/useDesigns.ts` (recommended location for your custom hook—create it)

---

## Requirements

### API

#### `GET /api/designs`

Query parameters:

- `search`: optional string, case-insensitive match on `name` **or** any `tags`.
- `page`: 1-based page index (default `1`).
- `pageSize`: number of items per page (default `5`).
- `sort`: accepts `favorites_desc` to order by favorites descending; omit for default ordering.

Response should include:

- `data`: current page of designs
- `page`, `pageSize`, `total`, `totalPages`

#### `POST /api/designs/favorite`

Body:

```json
{ "id": number, "delta": 1 | -1 }
```

- Adjust the design’s `favorites` count by `delta`.
- Clamp favorites to `>= 0`.
- Validate inputs (type, id exists, delta is allowed).
- Return the updated design.

### `/designs` Page

- Search input with **300 ms debounce** (avoid hitting the API on every keystroke).
- Paginated list with Prev/Next controls; show `name`, `tags`, and favorites count.
- Favorite toggle per row:
  - Optimistic UI update.
  - Roll back state if the POST request fails.
  - Use `aria-pressed` (or similar) for accessibility.
- Keep the page component lean by colocating data-fetching and state logic inside a custom hook (e.g., `useDesigns`).
- Display loading and error states that make sense to a user.

---

## Getting Started

1. **Install prerequisites**
   - Node.js 18+
   - Package manager of your choice (`npm`, `yarn`, `pnpm`, or `bun`)

2. **Install dependencies**

   ```bash
   cd /Users/srini/Code/GitHub/Fresh-Prints/screening-nextjs-base
   npm install
   ```

3. **Run the dev server**

   ```bash
   npm run dev
   ```

   Visit [http://localhost:3000](http://localhost:3000). The `/designs` route will be blank until you implement it.

4. **(Optional) Run tests**

   There are no prebuilt tests. Feel free to add unit tests (e.g., Jest, Testing Library) if you want to demonstrate that skill.

---

## Suggested Workflow

1. Implement the GET API route and verify it with a tool like `curl`, Postman, or `fetch` in the browser console.
2. Implement the POST favorite route and confirm optimistic updates can be rolled back.
3. Build the custom hook to orchestrate:
   - debounced search term
   - pagination state
   - API calls + error/loading state
   - optimistic favorite toggles
4. Build the `/designs` UI using the hook, ensuring buttons and inputs have accessible labels/ARIA attributes.

---

## Submission Checklist

- [ ] `GET /api/designs` supports search, pagination, and sorting.
- [ ] `POST /api/designs/favorite` validates input and clamps counts.
- [ ] `/designs` displays paginated, searchable data from the API.
- [ ] Favorite toggles feel instantaneous and recover from failures.
- [ ] Inputs and interactive elements meet basic accessibility expectations.
- [ ] Code is organized, readable, and typed.

Feel free to mention any trade-offs or follow-up ideas in your submission notes. Good luck!