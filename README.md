# icabs.eu

Website of ICABS (International Center for Applied Biological Research), built with [Astro](https://astro.build) and deployed on Netlify.

- English pages live at the root (`/services/...`), Croatian under `/hr/`.
- Test content (both languages) is in `src/data/services.ts`; case stories in `src/data/cases.ts`; shared UI strings and contact details in `src/i18n/ui.ts`.
- Old WordPress addresses are redirected in `public/_redirects`.

```bash
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```
