import { action, runtime, storage, tabs, windows } from '@addonova/browser';
import { defineBackground } from 'addonova/defines';

const DEFAULT_SIZE = { width: 1400, height: 800 };

function isAutomated() {
  return typeof navigator !== 'undefined' && navigator.webdriver === true;
}

async function getStorage(key) {
  const result = await storage.local.get(key);
  return result[key];
}

async function setStorage(key, value) {
  await storage.local.set({ [key]: value });
}

async function getCurrentWindow() {
  return windows.getCurrent();
}

async function getInterfaceId() {
  return (await getStorage('interface.id')) ?? '';
}

async function setInterfaceId(id) {
  await setStorage('interface.id', id);
}

function getThemeUrl() {
  return runtime.getURL('newtab.html');
}

async function createInterface() {
  const win = await getCurrentWindow();
  const width = DEFAULT_SIZE.width;
  const height = DEFAULT_SIZE.height;
  const top = Math.round((win.top ?? 0) + ((win.height ?? height) - height) / 2);
  const left = Math.round((win.left ?? 0) + ((win.width ?? width) - width) / 2);

  const created = await windows.create({
    url: getThemeUrl(),
    top,
    left,
    width,
    height,
    type: 'popup',
  });

  if (created?.id != null) {
    await setInterfaceId(created.id);
  }
}

async function focusOrCreateInterface() {
  const id = await getInterfaceId();
  if (!id) {
    await createInterface();
    return;
  }

  try {
    const win = await windows.get(id);
    if (win?.id != null) {
      await windows.update(win.id, { focused: true });
      return;
    }
  } catch {
    // Window no longer exists.
  }

  await setInterfaceId('');
  await createInterface();
}

async function openWelcomeTab(reason) {
  const manifest = runtime.getManifest();
  const homepage = manifest.homepage_url;
  if (!homepage || isAutomated()) return;

  const [activeTab] = await tabs.query({ active: true, currentWindow: true });
  const previousVersion = (await getStorage('lastupdate')) ?? 0;
  const daysSinceUpdate = (Date.now() - previousVersion) / (24 * 3600 * 1000);
  const shouldOpen = reason === 'install' || (reason === 'update' && daysSinceUpdate > 45);

  if (!shouldOpen) return;

  await tabs.create({
    url: homepage,
    active: reason === 'install',
    index: activeTab?.index != null ? activeTab.index + 1 : undefined,
  });
  await setStorage('lastupdate', Date.now());
}

export default defineBackground(() => {
  const actionApi = action ?? runtime;

  action.onClicked.addListener(() => {
    void focusOrCreateInterface();
  });

  windows.onRemoved.addListener((windowId) => {
    void (async () => {
      const id = await getInterfaceId();
      if (windowId === id) await setInterfaceId('');
    })();
  });

  runtime.onInstalled.addListener((details) => {
    void (async () => {
      if (details.reason === 'install') {
        await storage.local.set({ installedAt: Date.now() });
      }
      if (details.reason !== 'install' && details.reason !== 'update') return;
      try {
        await openWelcomeTab(details.reason);
      } catch (error) {
        console.error('Klak welcome tab failed', error);
      }
    })();
  });

  // Keep uninstall URL in sync when background starts.
  if (!isAutomated()) {
    try {
      const homepage = runtime.getManifest().homepage_url;
      if (homepage && runtime.setUninstallURL) {
        void runtime.setUninstallURL(homepage);
      }
    } catch (error) {
      console.error('Klak uninstall URL failed', error);
    }
  }

  void actionApi;
});
