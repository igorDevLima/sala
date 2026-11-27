import { appState } from './core/state.js';
import { initTheme, cycleTheme } from './core/theme.js';
import { registerSubjects } from './core/registry.js';
import { selectSubject } from './core/router.js';
import { showToast } from './core/utils.js';
import { SUBJECTS } from './subjects/index.js';

function applyFontState({ silent = false } = {}) {
  document.documentElement.classList.toggle('font-large', appState.fontLarge);
  const label = document.getElementById('font-toggle-label');
  if (label) label.textContent = appState.fontLarge ? 'Fonte: Grande' : 'Fonte: Normal';
  if (!silent) {
    showToast(appState.fontLarge ? 'Modo Projeção ativado (Fonte Grande)' : 'Tamanho de fonte Normal restaurado');
  }
}

function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
        showToast('Tela cheia bloqueada pelo navegador ou janela incorporada.', 'warn');
      });
    } else {
      document.exitFullscreen().catch(() => {});
    }
  } catch {
    showToast('Tela cheia indisponível neste ambiente.', 'warn');
  }
}

function toggleHeader() {
  const panel = document.getElementById('header-panel');
  const btn = document.getElementById('btn-toggle-header');
  const chevron = document.getElementById('header-chevron');
  const label = document.getElementById('header-toggle-label');

  const isHidden = panel.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', String(!isHidden));
  chevron.classList.toggle('rotate-180', !isHidden);
  label.textContent = isHidden ? 'Mostrar menu' : 'Esconder menu';
}

function bindGlobalControls() {
  document.getElementById('btn-theme-toggle')?.addEventListener('click', cycleTheme);

  document.getElementById('btn-font-toggle')?.addEventListener('click', () => {
    appState.setFontLarge(!appState.fontLarge);
    applyFontState();
  });

  document.getElementById('btn-fullscreen')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-toggle-header')?.addEventListener('click', toggleHeader);

  document.addEventListener('fullscreenchange', () => {
    const isFs = !!document.fullscreenElement;
    document.getElementById('fs-icon-expand')?.classList.toggle('hidden', isFs);
    document.getElementById('fs-icon-compress')?.classList.toggle('hidden', !isFs);
    const fsLabel = document.getElementById('fs-label');
    if (fsLabel) fsLabel.textContent = isFs ? 'Sair Tela Cheia' : 'Tela Cheia';
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  applyFontState({ silent: true });
  bindGlobalControls();

  registerSubjects(SUBJECTS);
  selectSubject('web');
});
