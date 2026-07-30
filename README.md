# NashTech Stories

This repository turns the supplied Abstract HTML template into a small news
website using Next.js 16 App Router, TypeScript, optimized local images and
React components. The original `css`, `fonts`, `images`, `media` and HTML files
are kept in place; assets used by the app are also copied to `public/` so
Next.js can serve them efficiently.

## Run it

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The demo admin account is
`admin@nashtech.local` / `admin123`.

Useful checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Features

- `/` is the supplied front-page idea rebuilt as a responsive masonry-style
  news grid. It includes a featured story, reusable cards, audio content,
  search, optimized `next/image` assets and metadata.
- `/about` and `/contact` are static routes connected to the homepage with
  reusable site navigation.
- `/category/[slug]` and `/posts/[id]` demonstrate dynamic routes and
  data-driven navigation. The post page supports standard, audio, gallery and
  video formats.
- `/api/posts` and `/api/posts/[id]` are simulated JSON API routes. `GET` is
  CORS-enabled for a third-party consumer; authenticated `POST`, `PATCH` and
  `DELETE` power the editor.
- `/admin/login` and `/admin/stories/*` provide authentication and
  content-management pages. Login uses an HTTP-only signed
  cookie. Stories have dedicated paginated list, create and edit URLs; the
  editor can also publish/unpublish and delete stories. Mutations use on-demand
  path revalidation so the public Server Component routes refresh.

Admin story routes:

- `/admin/stories/list?page=1`
- `/admin/stories/create`
- `/admin/stories/edit/[id]`
- `/examples/dynamic-routes-example-1`,
  `/examples/dynamic-routes-example-2` and
  `/examples/dynamic-routes-example-2/[id]` demonstrate static navigation and
  `[id]` dynamic navigation.
- `/examples/basics-final` documents and previews the JSON API.

The content service is intentionally simulated in memory for this demo.
It is shared through `globalThis` during a running process, so it is useful for
learning the request flow without requiring a database. A production version
would replace `src/lib/posts.ts` with a persistent data store and move the
demo credentials to a real identity provider.

## Rendering and optimization notes

- **SSG:** public `[slug]` and `[id]` routes use `generateStaticParams`, while
  static pages are prerendered automatically.
- **SSR:** the protected admin route reads request cookies and renders on the
  server for the active session.
- **CSR and hydration:** interactive headers, forms, authentication and the
  admin editor are Client Components; server-rendered markup is hydrated and
  then updated through browser `fetch` calls.
- **Next.js optimization:** the app uses Server Components by default,
  `next/image`, `next/font/local`, route-level metadata, nested layouts,
  automatic code splitting and on-demand cache revalidation.
