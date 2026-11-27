import { UI_ICONS } from '../../../../core/utils.js';
import { IONIC_BUILDER_CHALLENGES, IONIC_QUIZ_QUESTIONS } from './data.js';
import { mountIonicBuilder, IONIC_BUILDER_BUCKET } from './builder.js';
import { mountIonicQuiz, IONIC_QUIZ_BUCKET } from './quiz.js';

export default {
  id: 'ionic',
  subtitle: 'Atividade 1 • Principal',
  title: 'Componentes Ionic no HTML',
  accent: 'accent',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>`,

  getTotal() {
    return IONIC_BUILDER_CHALLENGES.length + IONIC_QUIZ_QUESTIONS.length;
  },

  getCompletedCount(state) {
    return state.getCompletedSet(IONIC_BUILDER_BUCKET).size + state.getCompletedSet(IONIC_QUIZ_BUCKET).size;
  },

  mount(container, ctx) {
    container.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-start sm:items-center justify-between gap-4 border-b border-line-subtle pb-4">
          <div class="space-y-0.5">
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">Componentes Ionic no HTML</h2>
            <p class="text-ink-muted text-sm">Monte interfaces móveis e identifique componentes oficiais do Ionic Framework.</p>
          </div>
          <div class="si-segmented" role="tablist" aria-label="Modo da atividade">
            <button type="button" role="tab" data-mode="builder" aria-selected="true" class="si-segmented-btn">
              ${UI_ICONS.fileCode}
              <span>Montar Tela Mobile</span>
            </button>
            <button type="button" role="tab" data-mode="quiz" aria-selected="false" class="si-segmented-btn">
              ${UI_ICONS.eye}
              <span>Quiz Visual Ionic</span>
            </button>
          </div>
        </div>

        <div data-panel="builder"></div>
        <div data-panel="quiz" class="hidden"></div>
      </div>
    `;

    const builderPanel = container.querySelector('[data-panel="builder"]');
    const quizPanel = container.querySelector('[data-panel="quiz"]');
    const btnBuilder = container.querySelector('[data-mode="builder"]');
    const btnQuiz = container.querySelector('[data-mode="quiz"]');

    mountIonicBuilder(builderPanel, ctx);
    mountIonicQuiz(quizPanel, ctx);

    function setMode(mode) {
      const isBuilder = mode === 'builder';
      builderPanel.classList.toggle('hidden', !isBuilder);
      quizPanel.classList.toggle('hidden', isBuilder);
      btnBuilder.setAttribute('aria-selected', String(isBuilder));
      btnQuiz.setAttribute('aria-selected', String(!isBuilder));
    }

    btnBuilder.addEventListener('click', () => setMode('builder'));
    btnQuiz.addEventListener('click', () => setMode('quiz'));

    setMode('builder');
  },
};
