import { i18n, runtime, storage } from '@addonova/browser';

const $ = (selector) => {
  if (typeof selector !== 'string') return null;
  const elements = document.querySelectorAll(selector);
  if (elements.length === 0) return null;
  return elements.length === 1 ? elements[0] : elements;
};

const THEMES = [
  'normal', 'tea', 'orange', 'galaxy', 'neo', 'boss', 'pop', 'retro', 'glow', 'begging', 'gravity', 'scenery'
];

function asset(path) {
  return runtime.getURL(path.replace(/^\//, ''));
}

function build(defs, parent = document.body) {
  defs.forEach((def) => {
    const count = def.repeat || 1;
    for (let i = 0; i < count; i += 1) {
      const el = document.createElement(def.tag);
      if (def.class) el.className = def.class;
      if (def.children) build(def.children, el);
      parent.appendChild(el);
    }
  });
}

async function storageGet(key) {
  const result = await storage.local.get(key);
  return result[key];
}

async function storageSet(key, value) {
  await storage.local.set({ [key]: value });
}

function applyTheme(name) {
  const themeName = THEMES.includes(name) ? name : 'normal';
  const style = $('.style');
  const icon = document.querySelector('.favicon');
  if (style) style.setAttribute('href', asset(`themes/${themeName}.css`));
  if (icon) icon.setAttribute('href', asset(`icons/${themeName}.svg`));
  document.querySelectorAll('.themes .theme').forEach((el) => {
    el.classList.toggle('active', el.id === themeName);
  });
  return themeName;
}

function startClock() {
  const update = () => {
    const date = new Date();
    const twelveHour = localStorage.twelveHourFormat === 'true';
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    if (twelveHour) {
      hours = ((hours + 11) % 12) + 1;
      $('.time').textContent = `${hours}:${minutes}`;
    } else {
      $('.time').textContent = `${String(hours).padStart(2, '0')}:${minutes}`;
    }
  };
  update();
  setInterval(update, 1000);
}

async function initThemes() {
  const saved = await storageGet('styleSheet');
  const current = applyTheme(saved);
  const themes = $('.themes');
  if (!themes) return current;

  themes.innerHTML = '';
  for (const theme of THEMES) {
    const div = document.createElement('div');
    div.id = theme;
    div.className = `theme ${current === theme ? 'active' : ''}`;

    const img = document.createElement('img');
    img.src = asset(`icons/${theme}.svg`);
    img.alt = theme;
    div.appendChild(img);
    themes.appendChild(div);
  }
  return current;
}

function initTranslate() {
  document.querySelectorAll('[data-message]').forEach((element) => {
    const key = element.dataset.message;
    const message = i18n.getMessage(key);
    if (message) element.textContent = message;
  });
}

async function initTooltip() {
  const tipShow = await storageGet('tip');
  $('.tooltip').classList.toggle('show', tipShow !== false);
}

function initSettings() {
  const timeFormat = localStorage.twelveHourFormat;
  $('.checked').classList.toggle('hide', timeFormat !== undefined ? timeFormat === 'true' : false);

  $('.closed').addEventListener('click', () => {
    void storageSet('tip', false);
    $('.closed').classList.add('hide');
    $('.opened').classList.add('show');
    $('.tooltip').classList.remove('show');
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('.opened') || event.target.closest('.closed')) return;
    $('.closed').classList.remove('hide');
    $('.opened').classList.remove('show');
  });

  $('.input').addEventListener('click', () => {
    const twelveHour = localStorage.twelveHourFormat === 'true';
    localStorage.twelveHourFormat = twelveHour ? 'false' : 'true';
    $('.checked').classList.toggle('hide', !twelveHour);
  });

  document.querySelectorAll('.themes .theme').forEach((el) => {
    el.addEventListener('click', async (event) => {
      const name = event.currentTarget.id;
      await storageSet('styleSheet', name);
      applyTheme(name);
    });
    el.addEventListener('mouseover', (event) => {
      $('.caption').innerText = event.currentTarget.id;
    });
    el.addEventListener('mouseout', () => {
      $('.caption').innerText = i18n.getMessage('themes') || 'themes';
    });
  });

  $('.fullscreen')?.addEventListener('click', () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) void elem.requestFullscreen();
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
  });
}

async function load() {
  const fullscreenIcon = document.querySelector('.fullscreen-icon');
  if (fullscreenIcon) fullscreenIcon.src = asset('icons/fullscreen.svg');
  build([
    {
      tag: 'div',
      class: 'fireflys',
      children: [{ tag: 'div', class: 'firefly', repeat: 25 }],
    },
    {
      tag: 'div',
      class: 'space',
      children: [{ tag: 'div', class: 'stars', repeat: 3 }],
    },
    {
      tag: 'div',
      class: 'layers',
      children: [{ tag: 'div', class: 'layer', repeat: 7 }],
    },
    { tag: 'div', class: 'time' },
    {
      tag: 'div',
      class: 'waves',
      children: [{ tag: 'div', class: 'wave', repeat: 5 }],
    },
  ], $('.template'));

  initTranslate();
  startClock();
  await initThemes();
  await initTooltip();
  initSettings();
}

if (document.readyState === 'complete') {
  void load();
} else {
  window.addEventListener('load', () => void load(), { once: true });
}
