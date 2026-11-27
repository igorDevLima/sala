import { SEMANTIC_ZONES, HTML_BUGS_CHALLENGES } from './data.js';
import { mountHtmlSemantic, HTML_SEMANTIC_BUCKET } from './semantic.js';
import { mountHtmlBugs, HTML_BUGS_BUCKET } from './bugs.js';

export default {
  id: 'html',
  subtitle: 'Atividade 2 • HTML5',
  title: 'HTML Semântico & Caça-Bugs',
  accent: 'emerald',
  icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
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
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-line-subtle pb-4">
          <div>
            <h2 class="text-2xl font-extrabold text-ink">HTML Semântico &amp; Caça-Bugs</h2>
            <p class="text-ink-muted text-sm sm:text-base">Estruture páginas com tags semânticas corretas e encontre erros clássicos no código HTML.</p>
          </div>
          <div class="flex items-center gap-2 bg-surface-2 p-1.5 rounded-2xl border border-line-subtle">
            <button type="button" data-mode="semantic" class="touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base">
              🧱 Estrutura Semântica
            </button>
            <button type="button" data-mode="bugs" class="touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base">
              🐞 Caça-Bugs HTML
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

      btnSem.className = isSem
        ? 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-emerald-600 text-white shadow'
        : 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base text-ink-2 hover:bg-surface';
      btnBugs.className = !isSem
        ? 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-emerald-600 text-white shadow'
        : 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base text-ink-2 hover:bg-surface';
    }

    btnSem.addEventListener('click', () => setMode('semantic'));
    btnBugs.addEventListener('click', () => setMode('bugs'));

    setMode('semantic');
  },
};
