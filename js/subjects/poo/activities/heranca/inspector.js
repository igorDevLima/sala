import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { highlightPython, renderStepButtons } from '../../utils.js';
import { HERANCA_INSPECTOR_QUIZ } from './data.js';

export const POO_HERANCA_INSPECTOR_BUCKET = 'poo.heranca.inspector';

export function mountHerancaInspector(container, ctx) {
  let idx = 0;
  let answered = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>
        <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
          ${UI_ICONS.teacher}
          <span>Gabarito</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-5 space-y-4">
          <div class="si-subpanel p-4 space-y-3">
            <div data-role="badge" class="text-xs font-semibold uppercase tracking-wider text-status-warn-ink"></div>
            <h3 data-role="title" class="font-display text-lg font-bold text-ink"></h3>
            <div class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Hierarquia de classes</div>
            <div data-role="diagram" class="space-y-1.5"></div>
          </div>

          <div class="si-code-shell">
            <div class="si-code-bar">
              <div class="flex items-center gap-2">
                ${UI_ICONS.fileCode}
                <span class="font-mono text-xs text-slate-200 font-semibold">mro_teste.py</span>
              </div>
            </div>
            <pre data-role="code" class="p-4 font-mono text-sm sm:text-[15px] overflow-x-auto"></pre>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div class="si-subpanel p-5 space-y-1.5">
            <div class="text-xs font-semibold uppercase tracking-wider text-status-warn-ink">Preveja o comportamento do Python</div>
            <p data-role="question" class="text-base sm:text-lg font-bold text-ink leading-relaxed"></p>
          </div>

          <div data-role="options" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5"></div>

          <div data-role="feedback" class="hidden si-feedback space-y-3">
            <div data-role="feedback-text"></div>
            <button type="button" data-action="next" class="hidden touch-btn si-btn si-btn-primary si-btn-lg">
              <span>Próxima análise</span>
              ${UI_ICONS.arrowRight}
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
            ? `<div class="text-center text-status-warn-ink font-mono text-xs font-bold py-0.5">▲</div>`
            : '';
        return `
          ${arrow}
          <div class="bg-surface border border-line-strong rounded-lg px-3.5 py-2 font-mono text-xs sm:text-sm font-semibold text-ink text-center">
            ${escapeHtml(node.label)}
          </div>
        `;
      })
      .join('');

    el('options').innerHTML = q.options
      .map(
        (opt, i) => `
        <button type="button" data-opt="${i}"
          class="hi-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-code hover:border-accent-light border border-line-strong text-code-ink font-mono font-bold text-sm sm:text-base text-center">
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
      'bg-status-warn text-slate-950 border-status-warn'
    );
  }

  function highlightOptionResult(chosenOpt) {
    const q = HERANCA_INSPECTOR_QUIZ[idx];
    container.querySelectorAll('.hi-opt-btn').forEach((btn, i) => {
      const val = q.options[i];
      if (val === q.answer) {
        btn.className =
          'hi-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-emerald-950/80 border-2 border-status-success text-emerald-300 font-mono font-bold text-sm sm:text-base text-center';
      } else if (val === chosenOpt) {
        btn.className =
          'hi-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-rose-950/80 border-2 border-status-error text-rose-300 font-mono font-bold text-sm sm:text-base text-center';
      } else {
        btn.className =
          'hi-opt-btn touch-btn px-4 py-3.5 rounded-xl bg-surface border border-line-subtle text-ink-muted font-mono font-semibold text-sm sm:text-base text-center opacity-50';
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
      fb.className = `si-feedback space-y-3 fade-in ${
        isRight ? 'si-feedback-success' : 'si-feedback-error'
      }`;
      el('feedback-text').innerHTML = `${isRight ? '<strong>Correto!</strong>' : '<strong>Não foi dessa vez.</strong>'} ${escapeHtml(q.explanation)}`;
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
      fb.className = 'si-feedback si-feedback-warn space-y-3 fade-in';
      el('feedback-text').innerHTML = `<strong>Gabarito:</strong> <code class="bg-code text-code-ink px-2 py-0.5 rounded font-mono text-xs">${escapeHtml(q.answer)}</code> — ${escapeHtml(q.explanation)}`;
      if (idx < HERANCA_INSPECTOR_QUIZ.length - 1) btnNext.classList.remove('hidden');
      fb.classList.remove('hidden');
    }
  });

  load(0);
}
