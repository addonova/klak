# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [4.1.1] - 2026-12-12

### Fixed

- Uninstall URL is now set correctly on startup.

## [4.1.0] - 2026-12-05

### Added

- Analog clock mode with hour, minute, and second hands and a center cap.
- Per-theme clock hand styling for every bundled theme.
- 12/24-hour format toggle that is shown only in the relevant clock mode.
- Firefox build metadata for data collection permissions and minimum version.
- Production-only `homepage_url`; development builds omit it.

### Changed

- Migrated the build system to [Addonova](https://github.com/addonova/addonova).
- Replaced SCSS compilation with stable, precompiled theme CSS in `public/themes`.
- Simplified extension icons to SVG and removed the legacy PNG icon set.
- Restructured the settings `time-check` markup into grouped time options.
- Updated localization catalogs for de, en, en_GB, en_US, es, ko, pt_BR, ru, and zh_CN.
- Refreshed README with scripts, load instructions, and project layout.

### Removed

- Legacy custom build tasks, workspace tooling, and SCSS sources.
- Clock numerals and tick marks from the analog clock face.

## [4.0.0] - 2026-12-02

### Added

- New tab page with a digital clock and animated backgrounds.
- Twelve selectable themes: normal, tea, orange, galaxy, neo, boss, pop, retro,
  glow, begging, gravity, and scenery.
- Theme picker with persisted selection.
- Fullscreen action for the new tab page.
- First-run tooltip and multi-language support.

[Unreleased]: https://github.com/code-hemu/klak-newtab/compare/v4.1.1...HEAD
[4.1.1]: https://github.com/code-hemu/klak-newtab/compare/v4.1.0...v4.1.1
[4.1.0]: https://github.com/code-hemu/klak-newtab/compare/v4.0.0...v4.1.0
[4.0.0]: https://github.com/code-hemu/klak-newtab/releases/tag/v4.0.0
