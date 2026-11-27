import { escapeHtml } from '../../../../core/utils.js';
import { IONIC_QUIZ_QUESTIONS } from './data.js';

export const IONIC_QUIZ_BUCKET = 'ionic.quiz';

export function mountIonicQuiz(container, ctx) {
  let idx = 0;
  let score = 0;
  let answered = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-3">
          <span data-role="progress" class="px-4 py-2 rounded-xl bg-accent/20 border border-accent/40 text-accent-light font-extrabold text-sm sm:text-base"></span>
          <span data-role="score" class="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 font-bold text-sm sm:text-base"></span>
        </div>
        <button type="button" data-action="answer"
          class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm flex items-center gap-2">
          Gabarito (Professor)
        </button>
      </div>

      <div data-role="question-box" class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-5 flex flex-col items-center">
          <div class="phone-frame" style="min-height: 410px;">
            <div class="phone-notch"></div>
            <div class="phone-screen">
              <div class="bg-[#3880ff] text-white px-4 py-3 font-bold text-base shadow-sm flex items-center justify-between">
                <span>Ionic Preview</span>
                <span class="text-xs opacity-80">v8 UI</span>
              </div>
              <div data-role="visual" class="flex-1 p-5 flex flex-col items-center justify-center bg-[#f4f5f8]"></div>
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-5">
            <div class="text-xs font-bold uppercase tracking-wider text-accent-light mb-2">Qual é a tag HTML deste componente Ionic?</div>
            <p data-role="desc" class="text-lg sm:text-xl font-bold text-ink leading-relaxed"></p>
          </div>

          <div data-role="options" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

          <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 space-y-3">
            <div data-role="feedback-text" class="text-base font-medium"></div>
            <button type="button" data-action="next"
              class="touch-btn px-7 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-extrabold text-base">
              Próxima Pergunta →
            </button>
          </div>
        </div>
      </div>

      <div data-role="summary" class="hidden max-w-xl mx-auto bg-surface-2/80 border border-line-subtle rounded-3xl p-8 text-center space-y-5">
        <div class="text-5xl">🏆</div>
        <h3 class="text-3xl font-extrabold text-ink">Quiz Visual Concluído!</h3>
        <p data-role="final-score" class="text-xl font-bold text-emerald-500"></p>
        <p data-role="final-msg" class="text-ink-2 text-base"></p>
        <button type="button" data-action="reset"
          class="touch-btn px-8 py-4 rounded-2xl bg-accent hover:bg-accent-dark text-white font-extrabold text-lg">
          ↺ Jogar Quiz Novamente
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
          class="iq-opt-btn touch-btn p-4 rounded-2xl bg-code hover:opacity-90 border-2 border-line-strong text-code-ink font-mono font-extrabold text-lg text-center">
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
          btn.className = 'iq-opt-btn touch-btn p-4 rounded-2xl bg-emerald-600/30 border-2 border-emerald-400 text-emerald-300 font-mono font-extrabold text-lg text-center';
        } else if (val === chosen) {
          btn.className = 'iq-opt-btn touch-btn p-4 rounded-2xl bg-rose-600/30 border-2 border-rose-400 text-rose-300 font-mono font-extrabold text-lg text-center';
        } else {
          btn.className = 'iq-opt-btn touch-btn p-4 rounded-2xl bg-surface border-2 border-line-subtle text-ink-muted font-mono font-extrabold text-lg text-center opacity-60';
        }
      });

      const fb = el('feedback');
      fb.className = isRight
        ? 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink space-y-3 fade-in'
        : 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink space-y-3 fade-in';
      el('feedback-text').innerHTML = isRight
        ? `✅ <strong>Correto!</strong> ${escapeHtml(q.explanation)}`
        : `❌ <strong>A resposta correta é ${escapeHtml(q.answer)}.</strong> ${escapeHtml(q.explanation)}`;
      container.querySelector('[data-action="next"]').textContent =
        idx < IONIC_QUIZ_QUESTIONS.length - 1 ? 'Próxima Pergunta →' : 'Ver Placar Final 🏆';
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
        el('final-score').textContent = `Você acertou ${score} de ${IONIC_QUIZ_QUESTIONS.length} componentes!`;
        el('final-msg').textContent =
          score >= 7
            ? 'Domínio excelente dos componentes visuais do Ionic Framework!'
            : score >= 5
              ? 'Ótimo desempenho! Vale revisar os poucos componentes que ficaram para trás.'
              : 'Bom começo! Tente novamente para fixar todas as tags Ionic.';
      }
    } else if (action === 'reset') {
      idx = 0;
      score = 0;
      load();
    } else if (action === 'answer') {
      container.querySelectorAll('.iq-opt-btn').forEach((btn, i) => {
        if (q.options[i] === q.answer) {
          btn.classList.add('ring-4', 'ring-amber-400', 'border-amber-400');
        }
      });
      ctx.showToast(`Gabarito: ${q.answer}`, 'warn');
    }
  });

  load();
}
