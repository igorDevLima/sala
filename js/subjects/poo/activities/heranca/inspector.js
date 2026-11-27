import { escapeHtml } from '../../../../core/utils.js';
import { highlightPython, renderStepButtons } from '../../utils.js';
import { HERANCA_INSPECTOR_QUIZ } from './data.js';

export const POO_HERANCA_INSPECTOR_BUCKET = 'poo.heranca.inspector';

export function mountHerancaInspector(container, ctx) {
  let idx = 0;
  let answered = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-2"></div>
        <button type="button" data-action="answer"
          class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm">
          Gabarito (Professor)
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-5 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 space-y-3">
            <div data-role="badge" class="text-xs font-bold uppercase tracking-wider text-amber-500"></div>
            <h3 data-role="title" class="text-lg font-extrabold text-ink"></h3>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted">Hierarquia de Classes:</div>
            <div data-role="diagram" class="space-y-2"></div>
          </div>

          <div class="bg-code border-2 border-line-subtle rounded-2xl overflow-hidden">
            <div class="bg-surface-2 px-4 py-2 border-b border-line-subtle font-mono text-xs text-ink-2 font-bold">
              mro_teste.py
            </div>
            <pre data-role="code" class="p-4 font-mono text-sm sm:text-base overflow-x-auto"></pre>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-5">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">Preveja o Comportamento do Python</div>
            <p data-role="question" class="text-lg sm:text-xl font-bold text-ink leading-relaxed"></p>
          </div>

          <div data-role="options" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>

          <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 space-y-3">
            <div data-role="feedback-text" class="text-sm sm:text-base font-medium"></div>
            <button type="button" data-action="next"
              class="hidden touch-btn px-6 py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-extrabold text-base">
              Próxima Análise →
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);
  const btnNext = container.querySelector('[data-action="next"]');

  function load(newIdx) {
    idx = newIdx;
    answered = false;
    const q = HERANCA_INSPECTOR_QUIZ[idx];

    el('badge').textContent = `Análise ${idx + 1} de ${HERANCA_INSPECTOR_QUIZ.length}`;
    el('title').textContent = q.title;
    el('question').textContent = q.question;
    el('code').innerHTML = highlightPython(q.code);
    el('feedback').classList.add('hidden');
    btnNext.classList.add('hidden');

    el('diagram').innerHTML = q.diagram
      .map((node, i) => {
        const arrow =
          i > 0
            ? `<div class="text-center text-amber-400 font-mono text-xs font-bold">▲</div>`
            : '';
        return `
          ${arrow}
          <div class="bg-surface border border-line-strong rounded-xl px-3.5 py-2.5 font-mono text-xs sm:text-sm font-bold text-ink text-center">
            ${escapeHtml(node.label)}
          </div>
        `;
      })
      .join('');

    el('options').innerHTML = q.options
      .map(
        (opt, i) => `
        <button type="button" data-opt="${i}"
          class="hi-opt-btn touch-btn p-4 rounded-2xl bg-code hover:opacity-90 border-2 border-line-strong text-code-ink font-mono font-extrabold text-base text-center">
          ${escapeHtml(opt)}
        </button>
      `
      )
      .join('');

    renderSteps();
  }

  function renderSteps() {
    el('steps').innerHTML = renderStepButtons(
      HERANCA_INSPECTOR_QUIZ,
      idx,
      ctx.state,
      POO_HERANCA_INSPECTOR_BUCKET,
      'bg-amber-600 text-white border-amber-400'
    );
  }

  function highlightOptionResult(chosenOpt) {
    const q = HERANCA_INSPECTOR_QUIZ[idx];
    container.querySelectorAll('.hi-opt-btn').forEach((btn, i) => {
      const val = q.options[i];
      if (val === q.answer) {
        btn.className =
          'hi-opt-btn touch-btn p-4 rounded-2xl bg-emerald-600/30 border-2 border-emerald-400 text-emerald-300 font-mono font-extrabold text-base text-center';
      } else if (val === chosenOpt) {
        btn.className =
          'hi-opt-btn touch-btn p-4 rounded-2xl bg-rose-600/30 border-2 border-rose-400 text-rose-300 font-mono font-extrabold text-base text-center';
      } else {
        btn.className =
          'hi-opt-btn touch-btn p-4 rounded-2xl bg-surface border-2 border-line-subtle text-ink-muted font-mono font-bold text-base text-center opacity-50';
      }
    });
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const q = HERANCA_INSPECTOR_QUIZ[idx];
    const fb = el('feedback');

    if (target.dataset.step !== undefined) {
      load(Number(target.dataset.step));
      return;
    }

    if (target.dataset.opt !== undefined) {
      if (answered) return;
      answered = true;
      const chosen = q.options[Number(target.dataset.opt)];
      const isRight = chosen === q.answer;

      if (isRight) {
        ctx.state.markCompleted(POO_HERANCA_INSPECTOR_BUCKET, q.id);
        ctx.notifyProgress();
        renderSteps();
      }

      highlightOptionResult(chosen);
      fb.className = `rounded-2xl p-4 border-2 space-y-3 ${
        isRight ? 'bg-emerald-500/20 border-emerald-400 text-ink' : 'bg-rose-500/20 border-rose-400 text-ink'
      }`;
      el('feedback-text').innerHTML = `${isRight ? '✅ <strong>Correto!</strong>' : '❌ <strong>Não foi dessa vez!</strong>'} ${escapeHtml(q.explanation)}`;
      if (idx < HERANCA_INSPECTOR_QUIZ.length - 1) btnNext.classList.remove('hidden');
      fb.classList.remove('hidden');
      return;
    }

    const action = target.dataset.action;
    if (action === 'next' && idx < HERANCA_INSPECTOR_QUIZ.length - 1) {
      load(idx + 1);
    } else if (action === 'answer') {
      answered = true;
      highlightOptionResult(q.answer);
      fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink space-y-3';
      el('feedback-text').innerHTML = `<strong>Gabarito:</strong> <code class="bg-code text-code-ink px-2 py-0.5 rounded">${escapeHtml(q.answer)}</code> — ${escapeHtml(q.explanation)}`;
      if (idx < HERANCA_INSPECTOR_QUIZ.length - 1) btnNext.classList.remove('hidden');
      fb.classList.remove('hidden');
    }
  });

  load(0);
}
