# My Journal (PWA)

A single-file trading journal, now installable as a Progressive Web App.
All data stays in your browser's `localStorage` — nothing is uploaded.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (HTML + CSS + JS) |
| `manifest.webmanifest` | Install prompt, app name, icon, standalone display |
| `sw.js` | Service worker: caches the app so it opens instantly and works offline |
| `icon-192.png`, `icon-512.png` | App icons |
| `.nojekyll` | Tells GitHub Pages to serve files as-is (faster builds) |

## Publish to GitHub Pages

1. Create a **public** repository on GitHub (e.g. `my-journal`).
2. Upload every file from this folder to the repo (drag & drop works).
3. In the repo, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source: Deploy from a branch** → **main** → **/ (root)** → Save.
5. Wait ~1 minute, then open `https://<your-username>.github.io/<repo-name>/`.

> Custom domain optional: add a `CNAME` file containing your domain, and set the same domain in Pages settings. GitHub provides free HTTPS — required for PWA install.

## Install it as a launcher

- **Chrome / Edge (Windows, Mac, Android):** open the site, then click the **Install app** icon in the address bar (or **⋮ → Cast, save, and share → Install page as app**). A desktop/mobile app icon is created and launches the journal in its own window with no browser tabs.
- **Safari (iPhone/iPad):** open the site → **Share** → **Add to Home Screen**.

After the first online visit, the app is cached and opens offline.

## Editing / updating

- Change the UI in `index.html` only. Your trades are **not** in these files — they live in the browser's localStorage.
- If you change `index.html`, the manifest or the icons, bump `VERSION` at the top of `sw.js` (e.g. `myjournal-v2`) so returning visitors get the new version immediately.
