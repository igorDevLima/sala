import { IONIC_BUILDER_CHALLENGES, IONIC_QUIZ_QUESTIONS } from './data.js';
import { mountIonicBuilder, IONIC_BUILDER_BUCKET } from './builder.js';
import { mountIonicQuiz, IONIC_QUIZ_BUCKET } from './quiz.js';

export default {
  id: 'ionic',
  subtitle: 'Atividade 1 • Principal',
  title: 'Componentes Ionic no HTML',
  accent: 'accent',
  icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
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
        <div class="flex flex-wrap items-center justify-between gap-4 border-b border-line-subtle pb-4">
          <div>
            <h2 class="text-2xl font-extrabold text-ink">Componentes Ionic no HTML</h2>
            <p class="text-ink-muted text-sm sm:text-base">Pratique a montagem de interfaces mobile e reconheça componentes oficiais do Ionic Framework.</p>
          </div>
          <div class="flex items-center gap-2 bg-surface-2 p-1.5 rounded-2xl border border-line-subtle">
            <button type="button" data-mode="builder" class="touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base">
              Montar Tela Mobile
            </button>
            <button type="button" data-mode="quiz" class="touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base">
              Quiz Visual Ionic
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

      btnBuilder.className = isBuilder
        ? 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-accent text-white shadow'
        : 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base text-ink-2 hover:bg-surface';
      btnQuiz.className = !isBuilder
        ? 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base bg-accent text-white shadow'
        : 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base text-ink-2 hover:bg-surface';
    }

    btnBuilder.addEventListener('click', () => setMode('builder'));
    btnQuiz.addEventListener('click', () => setMode('quiz'));

    setMode('builder');
  },
};
