# icabs.eu

Website of ICABS (International Center for Applied Biological Research), built with [Astro](https://astro.build) and deployed on Netlify.

- English pages live at the root (`/services/...`), Croatian under `/hr/`.
- Test content (both languages) is in `src/data/services.ts`; case stories in `src/data/cases.ts`; shared UI strings and contact details in `src/i18n/ui.ts`.
- Old WordPress addresses are redirected in `public/.htaccess` (ICABS hosting, Apache) and `public/_redirects` (Netlify copy). Keep the two in sync.

## Publishing

- Push to `main` → GitHub Actions builds the site into the `deploy` branch (`.github/workflows/deploy.yml`). The ICABS hosting pulls that branch every 5 minutes with a cron job running `scripts/pull-site.sh` (server copy: `~/pull-site.sh`, log: `~/logs/pull-site.log`).
- Push to `preview` → Netlify rebuilds the private preview copy at icabs.netlify.app.

```bash
npm install
npm run dev     # local preview
npm run build   # static site in dist/
```
