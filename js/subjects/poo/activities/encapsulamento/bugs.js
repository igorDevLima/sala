import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { highlightPython, renderStepButtons } from '../../utils.js';
import { ENCAP_BUG_CHALLENGES } from './data.js';

export const POO_ENCAP_BUGS_BUCKET = 'poo.encap.bugs';

export function mountEncapBugs(container, ctx) {
  let idx = 0;
  let lineFound = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>
        <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
          ${UI_ICONS.teacher}
          <span>Gabarito</span>
        </button>
      </div>

      <div class="si-subpanel p-4 space-y-1">
        <div data-role="badge" class="text-xs font-semibold uppercase tracking-wider text-status-error-ink"></div>
        <h3 data-role="title" class="font-display text-lg sm:text-xl font-bold text-ink"></h3>
        <p class="text-ink-2 text-sm">
          <strong class="text-ink">1.</strong> Toque na linha Python com erro de encapsulamento. <strong class="text-ink">2.</strong> Escolha a correção adequada.
        </p>
      </div>

      <div class="si-code-shell">
        <div class="si-code-bar">
          <div class="flex items-center gap-2">
            ${UI_ICONS.fileCode}
            <span class="font-mono text-xs sm:text-sm text-slate-200 font-semibold">encapsulamento.py</span>
          </div>
          <span class="text-xs text-slate-400">Toque na linha com erro</span>
        </div>
        <div data-role="lines" class="p-3 sm:p-4 space-y-1.5 font-mono text-sm sm:text-[15px]"></div>
      </div>

      <div data-role="fix-panel" class="hidden si-subpanel border-accent/40 p-4 sm:p-5 space-y-3 fade-in">
        <div class="text-sm font-semibold text-accent-light flex items-center gap-2">
          ${UI_ICONS.check}
          <span>Linha identificada. Selecione a correção em Python:</span>
        </div>
        <div data-role="fix-options" class="grid grid-cols-1 gap-2"></div>
      </div>

      <div data-role="feedback" class="hidden si-feedback space-y-3">
        <div data-role="feedback-text"></div>
        <button type="button" data-action="next" class="hidden touch-btn si-btn si-btn-success si-btn-lg">
          <span>Próximo desafio</span>
          ${UI_ICONS.arrowRight}
        </button>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);
  const btnNext = container.querySelector('[data-action="next"]');

  function load(newIdx) {
    idx = newIdx;
    lineFound = false;
    const ch = ENCAP_BUG_CHALLENGES[idx];

    el('badge').textContent = `Desafio ${idx + 1} de ${ENCAP_BUG_CHALLENGES.length}`;
    el('title').textContent = ch.title;
    el('fix-panel').classList.add('hidden');
    el('feedback').classList.add('hidden');
    btnNext.classList.add('hidden');

    renderSteps();
    renderLines();
  }

  function renderSteps() {
    el('steps').innerHTML = renderStepButtons(
      ENCAP_BUG_CHALLENGES,
      idx,
      ctx.state,
      POO_ENCAP_BUGS_BUCKET,
      'bg-status-success text-white border-status-success'
    );
  }

  function renderLines(highlightLine = null, isCorrectLine = false) {
    const ch = ENCAP_BUG_CHALLENGES[idx];
    el('lines').innerHTML = ch.lines
      .map((line, i) => {
        let cls = 'touch-btn w-full text-left px-3.5 py-2.5 rounded-lg border flex items-center gap-4 transition-all ';
        if (highlightLine === i && isCorrectLine) cls += 'bg-amber-950/60 border-status-warn';
        else if (highlightLine === i && !isCorrectLine) cls += 'bg-rose-950/60 border-status-error';
        else cls += 'bg-code-2 border-transparent hover:border-slate-600';

        return `
          <button type="button" data-line="${i}" class="${cls}">
            <span class="text-slate-500 font-semibold w-5 shrink-0 select-none tabular-nums text-right">${i + 1}</span>
            <span class="overflow-x-auto whitespace-pre">${highlightPython(line)}</span>
          </button>
        `;
      })
      .join('');
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const ch = ENCAP_BUG_CHALLENGES[idx];
    const fb = el('feedback');

    if (target.dataset.step !== undefined) {
      load(Number(target.dataset.step));
      return;
    }

    if (target.dataset.line !== undefined) {
      if (lineFound) return;
      const lineIndex = Number(target.dataset.line);
      if (lineIndex === ch.bugLine) {
        lineFound = true;
        renderLines(lineIndex, true);
        fb.classList.add('hidden');
        el('fix-options').innerHTML = ch.options
          .map(
            (opt, oi) => `
            <button type="button" data-fix="${oi}"
              class="touch-btn w-full text-left px-4 py-3 rounded-lg bg-code hover:border-accent-light border border-line-strong font-mono text-sm sm:text-[15px] font-semibold whitespace-pre overflow-x-auto">
              ${highlightPython(opt.text)}
            </button>
          `
          )
          .join('');
        el('fix-panel').classList.remove('hidden');
      } else {
        renderLines(lineIndex, false);
        fb.className = 'si-feedback si-feedback-error space-y-3 fade-in';
        el('feedback-text').textContent = `A linha ${lineIndex + 1} está válida. Procure o erro em outra linha.`;
        btnNext.classList.add('hidden');
        fb.classList.remove('hidden');
      }
      return;
    }

    if (target.dataset.fix !== undefined) {
      const opt = ch.options[Number(target.dataset.fix)];
      if (opt.correct) {
        ctx.state.markCompleted(POO_ENCAP_BUGS_BUCKET, ch.id);
        ctx.notifyProgress();
        renderSteps();
        fb.className = 'si-feedback si-feedback-success space-y-3 fade-in';
        el('feedback-text').innerHTML = `<strong>Bug corrigido!</strong> ${escapeHtml(ch.explanation)}`;
        if (idx < ENCAP_BUG_CHALLENGES.length - 1) btnNext.classList.remove('hidden');
        fb.classList.remove('hidden');
      } else {
        fb.className = 'si-feedback si-feedback-error space-y-3 fade-in';
        el('feedback-text').textContent = 'Essa alternativa não resolve o problema de encapsulamento. Tente outra.';
        btnNext.classList.add('hidden');
        fb.classList.remove('hidden');
      }
      return;
    }

    const action = target.dataset.action;
    if (action === 'next' && idx < ENCAP_BUG_CHALLENGES.length - 1) {
      load(idx + 1);
    } else if (action === 'answer') {
      lineFound = true;
      renderLines(ch.bugLine, true);
      const correctOpt = ch.options.find((o) => o.correct);
      fb.className = 'si-feedback si-feedback-warn space-y-2 fade-in';
      el('feedback-text').innerHTML = `<strong>Gabarito:</strong> Erro na linha ${ch.bugLine + 1}. Correção: <code class="bg-code text-code-ink px-2 py-0.5 rounded font-mono text-xs">${escapeHtml(correctOpt.text.trim())}</code> — ${escapeHtml(ch.explanation)}`;
      fb.classList.remove('hidden');
    }
  });

  load(0);
}
