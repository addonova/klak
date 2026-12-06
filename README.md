
<div align="center">
<h1>
   <sub>
      <img src="https://raw.githubusercontent.com/addonova/klak/refs/heads/main/public/icons/normal.svg" height="38" width="38">
   </sub>
   Klak - New Tab
</h1>

| Browser   | Install from ... | Status |
| :-------: | ---------------- | ------ |
| <img src="https://raw.githubusercontent.com/addonova/.github/refs/heads/main/profile/image/browser/edge.png" alt="Get Klak - New Tab for Microsoft Edge"> | <a href="https://microsoftedge.microsoft.com/addons/detail/klak-new-tab/efhdkicldnpbahdeonlddciolplijoeh">Edge Add-ons</a> | Stable & Development Versions Available
| <img src="https://raw.githubusercontent.com/addonova/.github/refs/heads/main/profile/image/browser/firefox.png" height="50" alt="Get Klak - New Tab for Firefox"> | <a href="https://addons.mozilla.org/en-US/firefox/addon/klak-new-tab/">Opera Add-ons</a> | Stable & Development Versions Available
| <img src="https://raw.githubusercontent.com/addonova/.github/refs/heads/main/profile/image/browser/chrome.png" alt="Get Klak - New Tab for chrome"> | <a href="https://chromewebstore.google.com/detail/klak-new-tab/aiedbcgelehdnojllldckpdjfkpmehap">Chrome Web Store</a> | Stable & Development Versions Available
| <img height="45" src="https://raw.githubusercontent.com/addonova/.github/refs/heads/main/profile/image/browser/naver.png" alt="Get Volume Booster for Whale"> | <a href="https://store.whale.naver.com/detail/djmgomdnfkdfgcdfllpfdmfoidoaajbe/">Whale Store</a> | Stable & Development Versions Available
| <img src="https://raw.githubusercontent.com/addonova/.github/refs/heads/main/profile/image/browser/github.png" height="50" alt="Get Klak - New Tab through GitHub"> | <a href="https://github.com/addonova/klak/releases">GitHub - Releases</a> | Development versions on Chromium MV3, Micreosoft Edge, Opera, and NAVER Whale.

</div>

Klak is a minimal, customizable new-tab browser extension with digital and analog clocks, selectable time formats, and animated themes, built with [Addonova](https://github.com/addonova/addonova).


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

## Notes

- Theme CSS is kept in `public/themes` with stable names because the new tab switches themes dynamically at runtime.
- All configured targets build as MV3 (Firefox uses MV3 with `background.scripts` compatibility as emitted by Addonova).
