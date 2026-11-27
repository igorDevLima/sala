import { showToast } from './utils.js';

const STORAGE_KEY = 'sala_interativa_theme';

/**
 * Lista ordenada de temas disponíveis.
 * Cada `id` corresponde a um bloco `[data-theme="..."]` em css/themes.css.
 */
export const THEMES = [
  { id: 'dark', label: 'Escuro', icon: '🌙' },
  { id: 'light', label: 'Claro', icon: '☀️' },
  { id: 'contrast', label: 'Contraste', icon: '◐' },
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
  if (iconEl) iconEl.textContent = theme.icon;
  if (labelEl) labelEl.textContent = `Tema: ${theme.label}`;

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
