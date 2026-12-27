# Portfolio

Nobuteru Mamiya's portfolio site. Next.js, Tailwind CSS v4, Motion, Biome.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Editing content

All text and works are in `src/data/portfolioData.ts`.

- **Add a work**: add one object to `works`. The card, tags, modal and both languages update on their own.
- **Add an experiment**: add one object to `experiments`. The Playground section appears once it has an item.
- **Show the X link**: fill in its `href` in `profile.socials`.
- **Videos**: put a silent 16:9 mp4 (about 3 MB or less) and a poster jpg in `public/media/`. Without a video, a placeholder is shown.
