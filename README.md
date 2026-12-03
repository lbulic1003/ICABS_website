# icabs.eu

Website of ICABS (International Center for Applied Biological Research), built with [Astro](https://astro.build) and hosted on the ICABS cPanel hosting (icabs.eu); a preview copy runs on Netlify.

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

## Launch history

- 3 December 2026: icabs.eu switched from WordPress to this site. The WordPress files were moved, not deleted, to `~/wordpress-old-2026-12-03` on the server; its database was left untouched. A full cPanel backup from that morning is stored in the server's home folder. new.icabs.eu (the test address) is no longer updated.

## Safety

- GitHub Actions are pinned to exact commit SHAs and npm packages to exact versions, so upstream changes cannot alter the build.
- `pull-site.sh` never copies PHP, CGI or other script files to the server, and refuses to publish an `.htaccess` that contains code-execution directives (AddHandler, SetHandler, AddType, php_value …). If that happens, `~/logs/pull-site.log` shows a `REFUSED` line and the live site stays as it was.
- The live pages load nothing from third-party servers (fonts and images are self-hosted).

**Created and maintained by Luka Bulić.**

## Copyright

All rights reserved. This repository is not licensed for reuse; see [COPYRIGHT.md](COPYRIGHT.md).
