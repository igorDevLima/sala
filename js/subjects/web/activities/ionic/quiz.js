import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { IONIC_QUIZ_QUESTIONS } from './data.js';

export const IONIC_QUIZ_BUCKET = 'ionic.quiz';

export function mountIonicQuiz(container, ctx) {
  let idx = 0;
  let score = 0;
  let answered = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2">
          <span data-role="progress" class="px-3 py-1.5 rounded-lg si-badge-accent font-semibold text-xs sm:text-sm tabular-nums"></span>
          <span data-role="score" class="px-3 py-1.5 rounded-lg si-badge-success font-semibold text-xs sm:text-sm tabular-nums"></span>
        </div>
        <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
          ${UI_ICONS.teacher}
          <span>Gabarito</span>
        </button>
      </div>

      <div data-role="question-box" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="phone-frame" style="min-height: 400px;">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              <div class="bg-[#2f6fed] text-white px-4 py-3 font-semibold text-sm flex items-center justify-between">
                <span>Ionic Preview</span>
                <span class="text-xs opacity-80">UI v8</span>
              </div>
              <div data-role="visual" class="flex-1 p-5 flex flex-col items-center justify-center bg-[#f4f5f8]"></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div class="si-subpanel p-5 space-y-1.5">
            <div class="text-xs font-semibold uppercase tracking-wider text-accent-light">Identifique o componente Ionic</div>
            <p data-role="desc" class="text-base sm:text-lg font-bold text-ink leading-relaxed"></p>
          </div>

          <div data-role="options" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>

          <div data-role="feedback" class="hidden si-feedback space-y-3">
            <div data-role="feedback-text"></div>
            <button type="button" data-action="next" class="touch-btn si-btn si-btn-primary si-btn-lg">
              <span>Próxima pergunta</span>
              ${UI_ICONS.arrowRight}
            </button>
          </div>
        </div>
      </div>

      <div data-role="summary" class="hidden max-w-lg mx-auto si-subpanel p-8 text-center space-y-4 fade-in">
        <div class="w-16 h-16 mx-auto rounded-2xl si-badge-success flex items-center justify-center">
          ${UI_ICONS.trophy}
        </div>
        <h3 class="font-display text-2xl font-bold text-ink">Quiz visual concluído</h3>
        <p data-role="final-score" class="text-lg font-bold text-status-success-ink tabular-nums"></p>
        <p data-role="final-msg" class="text-ink-2 text-sm sm:text-base"></p>
        <button type="button" data-action="reset" class="touch-btn si-btn si-btn-primary si-btn-lg">
          ${UI_ICONS.reset}
          <span>Refazer quiz</span>
        </button>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);

  function load() {
    const q = IONIC_QUIZ_QUESTIONS[idx];
    answered = false;

    el('question-box').classList.remove('hidden');
    el('summary').classList.add('hidden');
    el('progress').textContent = `Pergunta ${idx + 1} de ${IONIC_QUIZ_QUESTIONS.length}`;
    el('score').textContent = `Acertos: ${score}`;
    el('visual').innerHTML = q.visual;
    el('desc').textContent = q.desc;
    el('feedback').classList.add('hidden');

    el('options').innerHTML = q.options
      .map(
        (opt, i) => `
        <button type="button" data-opt-idx="${i}"
          class="iq-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-code hover:border-accent-light border border-line-strong text-code-ink font-mono font-bold text-base text-center">
          ${escapeHtml(opt)}
        </button>
      `
      )
      .join('');
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const q = IONIC_QUIZ_QUESTIONS[idx];

    if (target.dataset.optIdx !== undefined) {
      if (answered) return;
      answered = true;

      const chosen = q.options[Number(target.dataset.optIdx)];
      const isRight = chosen === q.answer;
      if (isRight) {
        score++;
        ctx.state.markCompleted(IONIC_QUIZ_BUCKET, q.id);
        ctx.notifyProgress();
      }
      el('score').textContent = `Acertos: ${score}`;

      container.querySelectorAll('.iq-opt-btn').forEach((btn, i) => {
        const val = q.options[i];
        if (val === q.answer) {
          btn.className = 'iq-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-emerald-950/80 border-2 border-status-success text-emerald-300 font-mono font-bold text-base text-center';
        } else if (val === chosen) {
          btn.className = 'iq-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-rose-950/80 border-2 border-status-error text-rose-300 font-mono font-bold text-base text-center';
        } else {
          btn.className = 'iq-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-surface border border-line-subtle text-ink-muted font-mono font-semibold text-base text-center opacity-50';
        }
      });

      const fb = el('feedback');
      fb.className = isRight
        ? 'si-feedback si-feedback-success space-y-3 fade-in'
        : 'si-feedback si-feedback-error space-y-3 fade-in';
      el('feedback-text').innerHTML = isRight
        ? `<strong>Correto!</strong> ${escapeHtml(q.explanation)}`
        : `<strong>A resposta correta é ${escapeHtml(q.answer)}.</strong> ${escapeHtml(q.explanation)}`;
      container.querySelector('[data-action="next"] span').textContent =
        idx < IONIC_QUIZ_QUESTIONS.length - 1 ? 'Próxima pergunta' : 'Ver resultado final';
      fb.classList.remove('hidden');
      return;
    }

    const action = target.dataset.action;
    if (action === 'next') {
      if (idx < IONIC_QUIZ_QUESTIONS.length - 1) {
        idx++;
        load();
      } else {
        el('question-box').classList.add('hidden');
        el('summary').classList.remove('hidden');
        el('final-score').textContent = `${score} de ${IONIC_QUIZ_QUESTIONS.length} componentes identificados`;
        el('final-msg').textContent =
          score >= 7
            ? 'Excelente domínio dos componentes visuais do Ionic Framework.'
            : score >= 5
              ? 'Bom desempenho. Vale revisar os componentes restantes para consolidar.'
              : 'Bom começo. Refaça o quiz para fixar todas as tags Ionic.';
      }
    } else if (action === 'reset') {
      idx = 0;
      score = 0;
      load();
    } else if (action === 'answer') {
      container.querySelectorAll('.iq-opt-btn').forEach((btn, i) => {
        if (q.options[i] === q.answer) {
          btn.classList.add('ring-2', 'ring-status-warn', 'border-status-warn');
        }
      });
      ctx.showToast(`Gabarito: ${q.answer}`, 'warn');
    }
  });

  load();
}
