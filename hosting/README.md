# Publishing canis.li

Preview the Hugo site locally and check the intended changes in `docs/`. Run the following commands from `hosting/` with Node 24.22+ and an authenticated Cloudflare CLI.

```sh
npm ci
npm run build
npx cf deploy --prebuilt --dry-run
npm run deploy
npm run verify
```

The deploy command publishes the working copies of Git-tracked files under `docs/`. Add new public files to Git first. The build excludes the old GitHub Pages CNAME and untracked previews. Git pushes alone do not publish the site.

The `canis-li-site` Worker serves static assets and streams HTML files over 25 MiB from the private R2 bucket of the same name. The deploy script checks R2 checksums and uploads changed course pages. The apex and www use proxied DNS. Keep the more specific application routes on their own Workers.
