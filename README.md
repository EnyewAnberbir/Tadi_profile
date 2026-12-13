# Tadiwos — Creative Portfolio

An animated one-page portfolio built from the "Tadi Graphics" PDF. It uses Next.js 16, Motion and Lenis.

```bash
npm install
npm run dev      # http://localhost:3100
npm run build && npm start
```

- Text, skills, services, works, logos (brands) and contact links: `src/lib/data.ts`
- Images (taken from the PDF): `src/assets/` — replace them with higher-resolution originals under the same names for sharper results
- Colors and layout: `src/app/globals.css` (`--navy`, `--gold`, `--slate`)
- Sections: `src/components/` (hero, about, services, work, brands, contact)
