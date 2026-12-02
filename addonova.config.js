import { defineConfig } from 'addonova';

export default defineConfig({
  browsers: ['chrome', 'edge', 'firefox', 'naver'],
  browserApi: 'bundle',
  minify: false,
  manifest: ({ browser }) => {
    const base = {
      name: '__MSG_app_name__',
      version: '4.0.0',
      description: '__MSG_app_description__',
      default_locale: 'en',
      homepage_url: 'https://www.codehemu.in/2025/10/wave-clock.html',
      permissions: ['storage'],
      short_name: '__MSG_app_short_name__',
      icons: {
        32: 'icons/32.png',
        48: 'icons/48.png',
        64: 'icons/64.png',
        128: 'icons/128.png',
      },
      action: {
        default_title: '__MSG_app_name__',
        default_icon: {
          32: 'icons/32.png',
          48: 'icons/48.png',
          64: 'icons/64.png',
          128: 'icons/128.png',
        },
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
            id: 'hello@codehemu.in',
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
