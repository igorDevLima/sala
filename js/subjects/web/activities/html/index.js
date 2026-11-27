import { UI_ICONS } from '../../../../core/utils.js';
import { SEMANTIC_ZONES, HTML_BUGS_CHALLENGES } from './data.js';
import { mountHtmlSemantic, HTML_SEMANTIC_BUCKET } from './semantic.js';
import { mountHtmlBugs, HTML_BUGS_BUCKET } from './bugs.js';

export default {
  id: 'html',
  subtitle: 'Atividade 2 • HTML5',
  title: 'HTML Semântico & Caça-Bugs',
  accent: 'emerald',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
  </svg>`,

  getTotal() {
    return SEMANTIC_ZONES.length + HTML_BUGS_CHALLENGES.length;
  },

  getCompletedCount(state) {
    return state.getCompletedSet(HTML_SEMANTIC_BUCKET).size + state.getCompletedSet(HTML_BUGS_BUCKET).size;
  },

  mount(container, ctx) {
    container.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-start sm:items-center justify-between gap-4 border-b border-line-subtle pb-4">
          <div class="space-y-0.5">
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">HTML Semântico &amp; Caça-Bugs</h2>
            <p class="text-ink-muted text-sm">Estruture páginas com tags semânticas e identifique erros comuns no código HTML.</p>
          </div>
          <div class="si-segmented" role="tablist" aria-label="Modo da atividade">
            <button type="button" role="tab" data-mode="semantic" aria-selected="true" class="si-segmented-btn">
              <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 5h16M4 12h10M4 19h16" /></svg>
              <span>Estrutura Semântica</span>
            </button>
            <button type="button" role="tab" data-mode="bugs" aria-selected="false" class="si-segmented-btn">
              ${UI_ICONS.error}
              <span>Caça-Bugs HTML</span>
            </button>
          </div>
        </div>

        <div data-panel="semantic"></div>
        <div data-panel="bugs" class="hidden"></div>
      </div>
    `;

    const semPanel = container.querySelector('[data-panel="semantic"]');
    const bugsPanel = container.querySelector('[data-panel="bugs"]');
    const btnSem = container.querySelector('[data-mode="semantic"]');
    const btnBugs = container.querySelector('[data-mode="bugs"]');

    mountHtmlSemantic(semPanel, ctx);
    mountHtmlBugs(bugsPanel, ctx);

    function setMode(mode) {
      const isSem = mode === 'semantic';
      semPanel.classList.toggle('hidden', !isSem);
      bugsPanel.classList.toggle('hidden', isSem);
      btnSem.setAttribute('aria-selected', String(isSem));
      btnBugs.setAttribute('aria-selected', String(!isSem));
    }

    btnSem.addEventListener('click', () => setMode('semantic'));
    btnBugs.addEventListener('click', () => setMode('bugs'));

    setMode('semantic');
  },
};
