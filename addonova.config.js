import { defineConfig } from 'addonova';

export default defineConfig({
  browsers: ['chrome', 'edge', 'firefox', 'naver'],
  browserApi: 'bundle',
  minify: true,
  sourcemap: false,
  manifest: ({ browser, mode }) => {
    const base = {
      name: '__MSG_app_name__',
      version: '4.1.0',
      description: '__MSG_app_description__',
      default_locale: browser == 'naver'? 'ko':'en',
      ...(mode === 'production'
        ? { homepage_url: 'https://www.codehemu.in/2025/10/wave-clock.html' }
        : {}),
      permissions: ['storage'],
      short_name: '__MSG_app_short_name__',
      icons: 'icons/normal.svg',
      action: {
        default_title: '__MSG_app_name__',
        default_icon: 'icons/normal.svg'
      },
      content_security_policy: {
        extension_pages: "script-src 'self'; object-src 'self'",
      },
    };

    if (browser === 'firefox') {
      return {
        ...base,
        background: {
          scripts: ['background.js'],
        },
        browser_specific_settings: {
          gecko: {
            id: 'klak-newtab@codehemu.in',
            strict_min_version: '142.0',
            data_collection_permissions: {
              required: ['none'],
            },
          },
          gecko_android: {
            strict_min_version: '142.0',
          },
        },
      };
    }

    return base;
  },
});
