import { escapeHtml } from '../../../../core/utils.js';
import { HTML_BUGS_CHALLENGES } from './data.js';

export const HTML_BUGS_BUCKET = 'html.bugs';

export function mountHtmlBugs(container, ctx) {
  let idx = 0;
  let lineFound = false;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-2"></div>
        <button type="button" data-action="answer"
          class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm">
          Gabarito (Professor)
        </button>
      </div>

      <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4">
        <div data-role="badge" class="text-xs font-bold uppercase tracking-wider text-rose-500 mb-1"></div>
        <h3 data-role="title" class="text-xl font-extrabold text-ink mb-1"></h3>
        <p class="text-ink-2 text-sm sm:text-base">
          <strong>Passo 1:</strong> Toque na linha de código que contém o erro de HTML. <strong>Passo 2:</strong> Escolha a correção certa.
        </p>
      </div>

      <div class="bg-code border-2 border-line-subtle rounded-2xl overflow-hidden">
        <div class="bg-surface-2 px-4 py-2.5 border-b border-line-subtle font-mono text-xs sm:text-sm text-ink-2 font-semibold">
          index.html — Toque na linha com BUG
        </div>
        <div data-role="lines" class="p-3 sm:p-4 space-y-2 font-mono text-sm sm:text-base"></div>
      </div>

      <div data-role="fix-panel" class="hidden bg-surface-2/80 border-2 border-accent/50 rounded-2xl p-4 sm:p-5 space-y-3 fade-in">
        <div class="text-base font-extrabold text-accent-light">
          ✅ Linha do erro encontrada! Agora escolha a correção correta:
        </div>
        <div data-role="fix-options" class="grid grid-cols-1 gap-3"></div>
      </div>

      <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 text-sm sm:text-base space-y-3">
        <div data-role="feedback-text"></div>
        <button type="button" data-action="next"
          class="hidden touch-btn px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-extrabold text-base">
          Próximo Caça-Bugs →
        </button>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);
  const btnNext = container.querySelector('[data-action="next"]');

  function load(newIdx) {
    idx = newIdx;
    lineFound = false;
    const ch = HTML_BUGS_CHALLENGES[idx];

    el('badge').textContent = `Desafio ${idx + 1} de ${HTML_BUGS_CHALLENGES.length}`;
    el('title').textContent = ch.title;
    el('fix-panel').classList.add('hidden');
    el('feedback').classList.add('hidden');
    btnNext.classList.add('hidden');

    renderSteps();
    renderLines();
  }

  function renderSteps() {
    el('steps').innerHTML = HTML_BUGS_CHALLENGES.map((c, i) => {
      const done = ctx.state.isCompleted(HTML_BUGS_BUCKET, c.id);
      const active = i === idx;
      let cls = 'touch-btn px-4 py-2 rounded-xl font-bold text-sm border-2 ';
      if (active) cls += 'bg-emerald-600 text-white border-emerald-400';
      else if (done) cls += 'bg-emerald-500/20 text-emerald-500 border-emerald-500/50';
      else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
      return `<button type="button" data-step="${i}" class="${cls}">${done ? '✓ ' : ''}${i + 1}</button>`;
    }).join('');
  }

  function renderLines(highlightLine = null, isCorrectLine = false) {
    const ch = HTML_BUGS_CHALLENGES[idx];
    el('lines').innerHTML = ch.lines
      .map((line, i) => {
        let cls = 'touch-btn w-full text-left px-4 py-3 rounded-xl border-2 flex items-center gap-4 transition-all ';
        if (highlightLine === i && isCorrectLine) cls += 'bg-amber-500/20 border-amber-400 text-amber-100';
        else if (highlightLine === i && !isCorrectLine) cls += 'bg-rose-500/20 border-rose-400 text-rose-200';
        else cls += 'bg-slate-900/90 border-slate-800 hover:border-slate-500 text-slate-200';

        return `
          <button type="button" data-line="${i}" class="${cls}">
            <span class="text-slate-500 font-bold w-6 shrink-0 select-none">${i + 1}</span>
            <span class="overflow-x-auto whitespace-pre">${escapeHtml(line)}</span>
          </button>
        `;
      })
      .join('');
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const ch = HTML_BUGS_CHALLENGES[idx];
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
              class="touch-btn w-full text-left px-4 py-3.5 rounded-xl bg-code hover:bg-accent/25 border-2 border-line-strong hover:border-accent font-mono text-sm sm:text-base text-code-ink font-bold">
              ${escapeHtml(opt.text)}
            </button>
          `
          )
          .join('');
        el('fix-panel').classList.remove('hidden');
      } else {
        renderLines(lineIndex, false);
        fb.className = 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink font-semibold space-y-3';
        el('feedback-text').textContent = `❌ A linha ${lineIndex + 1} está correta! Procure o erro em outra linha.`;
        btnNext.classList.add('hidden');
        fb.classList.remove('hidden');
      }
      return;
    }

    if (target.dataset.fix !== undefined) {
      const opt = ch.options[Number(target.dataset.fix)];
      if (opt.correct) {
        ctx.state.markCompleted(HTML_BUGS_BUCKET, ch.id);
        ctx.notifyProgress();
        renderSteps();
        fb.className = 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink font-semibold space-y-3';
        el('feedback-text').innerHTML = `🎉 <strong>Bug eliminado!</strong> ${escapeHtml(ch.explanation)}`;
        if (idx < HTML_BUGS_CHALLENGES.length - 1) btnNext.classList.remove('hidden');
        fb.classList.remove('hidden');
      } else {
        fb.className = 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink font-semibold space-y-3';
        el('feedback-text').textContent = '❌ Essa correção ainda não é válida em HTML5. Tente outra opção!';
        btnNext.classList.add('hidden');
        fb.classList.remove('hidden');
      }
      return;
    }

    const action = target.dataset.action;
    if (action === 'next' && idx < HTML_BUGS_CHALLENGES.length - 1) {
      load(idx + 1);
    } else if (action === 'answer') {
      lineFound = true;
      renderLines(ch.bugLine, true);
      const correctOpt = ch.options.find((o) => o.correct);
      fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold space-y-2';
      el('feedback-text').innerHTML = `<strong>Gabarito:</strong> Erro na linha ${ch.bugLine + 1}. Correção: <code class="bg-code text-code-ink px-2 py-0.5 rounded">${escapeHtml(correctOpt.text)}</code> — ${escapeHtml(ch.explanation)}`;
      fb.classList.remove('hidden');
    }
  });

  load(0);
}
