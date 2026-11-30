# Kirill (tootaken) — Product Creator & Full-Stack Developer

Portfolio site built with React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lucide React.

## Development

```sh
pnpm install
pnpm dev
```

## Production

```sh
pnpm build
pnpm preview
```

The static build is generated in `dist/`. Vite's base path is `/kirill-portfolio/`; the GitHub Actions workflow builds the site and deploys it to GitHub Pages on pushes to `main`.

## Content and case studies

`src/data.ts` contains the services and project case studies. Each project has localized titles and descriptions, a category, technology stack, preview image and gallery. Opening a project card displays its full description and images in a dialog. A project link and trailer link are shown when their respective URLs are present; projects without a public URL show a preview label instead.

New project images are stored in `public/images/new/` by project slug. The Bubble Guys gallery uses tablet-version screenshots, and the Phone Clicker case uses images from the updated game. A local Phone Clicker trailer is stored in `public/videos/`. Image and local video paths use Vite's base URL so they work under the configured GitHub Pages path.

## Languages and interaction

`src/i18n.tsx` defines Russian and English translations and the language context. Russian is the default; the language toggle updates the content immediately and saves the selection in `localStorage` under `wxoao-language` when storage is available. Document language, title, description, accessible labels and image descriptions are translated as well.

Motion respects the visitor's reduced-motion preference. The contact and project dialogs support Escape, keyboard focus containment and backdrop dismissal. Contact links use email and Telegram.
