# icabs.eu

Website of ICABS (International Center for Applied Biological Research), built with [Astro](https://astro.build) and deployed on Netlify.

- English pages live at the root (`/services/...`), Croatian under `/hr/`.
- Test content (both languages) is in `src/data/services.ts`; case stories in `src/data/cases.ts`; shared UI strings and contact details in `src/i18n/ui.ts`.
- Old WordPress addresses are redirected in `public/.htaccess` (ICABS hosting, Apache) and `public/_redirects` (Netlify copy). Keep the two in sync.

## Publishing

- Push to `main` → GitHub Actions builds the site and uploads it to the ICABS hosting over FTPS (`.github/workflows/deploy.yml`, secret `FTP_PASSWORD`).
- Push to `preview` → Netlify rebuilds the private preview copy at icabs.netlify.app.

```bash
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```
