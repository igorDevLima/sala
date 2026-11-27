import { showToast } from './utils.js';

const STORAGE_KEY = 'sala_interativa_theme';

/**
 * Lista ordenada de temas disponíveis.
 * Cada `id` corresponde a um bloco `[data-theme="..."]` em css/themes.css.
 */
export const THEMES = [
  {
    id: 'dark',
    label: 'Escuro',
    iconSvg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`,
  },
  {
    id: 'light',
    label: 'Claro',
    iconSvg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`,
  },
  {
    id: 'contrast',
    label: 'Contraste',
    iconSvg: `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path fill="currentColor" stroke="none" d="M12 3a9 9 0 000 18V3z" /></svg>`,
  },
];

let currentThemeId = 'dark';

function readSavedTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.some((t) => t.id === saved)) return saved;
  } catch {
    // Sem acesso ao localStorage
  }
  return THEMES[0].id;
}

export function applyTheme(themeId, { silent = false } = {}) {
  const theme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  currentThemeId = theme.id;

  document.documentElement.dataset.theme = theme.id;

  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // Ignora
  }

  const iconEl = document.getElementById('theme-toggle-icon');
  const labelEl = document.getElementById('theme-toggle-label');
  if (iconEl) iconEl.innerHTML = theme.iconSvg;
  if (labelEl) labelEl.textContent = theme.label;

  if (!silent) {
    showToast(`Tema alterado para ${theme.label}`);
  }
}

export function cycleTheme() {
  const idx = THEMES.findIndex((t) => t.id === currentThemeId);
  const next = THEMES[(idx + 1) % THEMES.length];
  applyTheme(next.id);
}

export function initTheme() {
  applyTheme(readSavedTheme(), { silent: true });
}
