# Portfolio – Jonathan Olivos

Personal portfolio in English and Spanish, built as a static site.

**Live site:** https://jonathanolivos.dev

## Tech Stack

- **Next.js 15** (App Router, static export) and **React 19**
- **TypeScript**
- **Tailwind CSS 4** and **shadcn/ui** components
- **Formspree** for the contact form

## Structure

```bash
src/
├── app/
│   ├── (en)/       # English routes: /, /resume, /work, ...
│   ├── (es)/es/    # Spanish routes: /es, /es/resume, ...
│   ├── sitemap.ts
│   └── robots.ts
├── content/        # All texts (en.ts, es.ts), links and page metadata
├── views/          # One component per page, shared by both languages
├── components/     # Navigation, form and UI components
└── fonts/          # Self-hosted JetBrains Mono
```

To change a text, edit it in both `src/content/en.ts` and `src/content/es.ts`.
TypeScript reports an error if one language is missing a text.

The resumes are `public/Jonathan_Olivos_CV.pdf` (English) and
`public/Jonathan_Olivos_CV_ES.pdf` (Spanish).

## Development

```bash
npm install
npm run dev
npm run lint
npm run build   # writes the site to /out
```

## Deployment

Vercel builds and publishes the site on every push to `main`.

## License

MIT
