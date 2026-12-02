# Klak - New Tab

Klak is a minimal, customizable new-tab browser extension with a digital clock and animated themes, built with [Addonova](https://github.com/addonova/addonova).


## Scripts

- `npm run dev` — build themes, then watch/rebuild with Addonova.
- `npm run build` — build themes and all configured browser targets.
- `npm run pack` — package a previous build as an archive.
- `npm run validate` — validate config/manifests/locales.

## Load the extension

1. `npm install`
2. `npm run build`
3. Load unpacked:
   - Chrome/Edge/Naver: `dist/chrome`, `dist/edge`, or `dist/naver`
   - Firefox: `dist/firefox`

## Layout

- `src/entrypoints/background.js` — background/action/window/install logic.
- `src/entrypoints/newtab/` — new tab override page (HTML, JS, base CSS).
- `src/_locales/*.i18n` — localized manifest/messages.
- `public/icons/` — extension icons, theme preview SVGs, waves/fullscreen icons.
- `public/fonts/` — theme fonts.
- `public/themes/` — compiled stable theme CSS loaded dynamically at runtime.
- `scripts/fix-theme-css.mjs` — inlines theme SCSS imports and normalizes asset paths.
- `demo/klak-main/` — original source/reference snapshot.

## Notes

- Theme CSS is kept in `public/themes` with stable names because the new tab switches themes dynamically at runtime.
- All configured targets build as MV3 (Firefox uses MV3 with `background.scripts` compatibility as emitted by Addonova).
