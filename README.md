# My Journal (PWA + Android launcher)

A single-file trading journal, installable as a Progressive Web App **and** as a small signed Android APK.
All data stays on your device in `localStorage` — nothing is uploaded.

**Live site:** https://hatimshahbukhari012-design.github.io/my-journal/

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (HTML + CSS + JS) |
| `manifest.webmanifest` | Install prompt, app name, icon, standalone display |
| `sw.js` | Service worker: caches the app so it opens instantly and works offline |
| `icon-192.png`, `icon-512.png` | App icons, generated from `Trading Journal Growth Icon.png` |
| `my-journal.apk` | Signed Android launcher (~50 KB), package `com.fahad.myjournal` |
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

## Android APK launcher

`my-journal.apk` is a tiny WebView wrapper that opens the GitHub Pages app as a standalone app (its own icon, no browser tabs).

- **From GitHub:** open `https://hatimshahbukhari012-design.github.io/my-journal/my-journal.apk` on your phone and install it.
- **From a PC:** `adb install -r my-journal.apk`
- Package: `com.fahad.myjournal` · version 1.3 · min Android 7.0 (API 24).
- Tap a trade's screenshot to open a fullscreen viewer: pinch or double-tap to zoom, drag to pan.
- It loads the live site; if there is no connection it falls back to a bundled copy of the HTML inside the APK.
- The APK is signed with a self-signed key. To upgrade later with the same signature, rebuild using `my-journal.keystore` (kept locally, excluded from git via `.gitignore`); otherwise uninstall the old version first.

## Editing / updating

- Change the UI in `index.html` only. Your trades are **not** in these files — they live in the browser's localStorage.
- If you change `index.html`, the manifest or the icons, bump `VERSION` at the top of `sw.js` (e.g. `myjournal-v2`) so returning visitors get the new version immediately.
