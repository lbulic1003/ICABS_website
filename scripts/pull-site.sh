#!/bin/bash
# Runs on the ICABS hosting every 5 minutes (cPanel cron job).
# Fetches the latest built site from the `deploy` branch on GitHub and,
# if it changed, copies it into the website folder.
#
# Server copy: /home/icabs/pull-site.sh
# Cron:        */5 * * * * /bin/bash $HOME/pull-site.sh >> $HOME/logs/pull-site.log 2>&1
#
# Publishes to the live site (public_html). The old WordPress site was moved,
# not deleted, to ~/wordpress-old-2026-12-03 on 3 December 2026.
# Files in public_html that are not part of the site are removed on each update,
# except .well-known and cgi-bin.

set -euo pipefail

REPO="https://github.com/lbulic1003/ICABS_website.git"
BRANCH="deploy"
SRC="$HOME/site-deploy"
DEST="$HOME/public_html"

if [ ! -d "$SRC/.git" ]; then
  git clone --quiet --depth 1 --branch "$BRANCH" "$REPO" "$SRC"
  FORCE=1
else
  FORCE=0
fi

cd "$SRC"
git fetch --quiet --depth 1 origin "$BRANCH"

if [ "$FORCE" = 1 ] || [ "$(git rev-parse HEAD)" != "$(git rev-parse "origin/$BRANCH")" ] || [ ! -f "$DEST/index.html" ]; then
  git reset --quiet --hard "origin/$BRANCH"
  mkdir -p "$DEST"
  rsync -rlt --delete \
    --exclude '.git' --exclude '.well-known' --exclude 'cgi-bin' \
    "$SRC"/ "$DEST"/
  echo "$(date '+%Y-%m-%d %H:%M:%S') published $(git log -1 --format=%s)"
fi
