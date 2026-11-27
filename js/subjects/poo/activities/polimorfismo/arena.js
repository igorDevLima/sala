import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { highlightPython, renderStepButtons } from '../../utils.js';
import { POLY_ARENA_SCENARIOS } from './data.js';

export const POO_POLY_ARENA_BUCKET = 'poo.poly.arena';

export function mountPolyArena(container, ctx) {
  let idx = 0;
  let queue = [];
  let executionTrace = [];

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>
        <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
          ${UI_ICONS.teacher}
          <span>Simular tudo</span>
        </button>
      </div>

      <div class="si-subpanel p-4 space-y-1">
        <div data-role="badge" class="text-xs font-semibold uppercase tracking-wider text-accent-light"></div>
        <h3 data-role="title" class="font-display text-lg sm:text-xl font-bold text-ink"></h3>
        <p data-role="desc" class="text-ink-2 text-sm leading-relaxed"></p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-6 space-y-3">
          <div class="text-sm font-semibold text-ink">1. Toque nas classes para adicionar objetos à lista <code class="font-mono text-accent-light">fila</code>:</div>
          <div data-role="variants" class="space-y-2.5"></div>
        </div>

        <div class="lg:col-span-6 space-y-4">
          <div class="si-code-shell">
            <div class="si-code-bar">
              <div class="flex items-center gap-2">
                ${UI_ICONS.fileCode}
                <span class="font-mono text-xs text-slate-200 font-semibold">loop_polimorfico.py</span>
              </div>
            </div>
            <pre data-role="loop-code" class="p-4 font-mono text-xs sm:text-sm overflow-x-auto"></pre>
          </div>

          <div class="si-subpanel p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm font-semibold text-ink">2. Fila de objetos (<span data-role="queue-count" class="tabular-nums">0</span>/5)</span>
              <button type="button" data-action="clear-queue" class="si-btn si-btn-secondary px-2.5 py-1 text-xs">
                ${UI_ICONS.reset}
                <span>Esvaziar</span>
              </button>
            </div>
            <div data-role="queue-pills" class="flex flex-wrap gap-2 min-h-[42px]"></div>
            <button type="button" data-action="run-loop" class="touch-btn si-btn si-btn-primary si-btn-lg w-full">
              ${UI_ICONS.play}
              <span>Executar loop polimórfico</span>
            </button>
          </div>

          <div class="si-code-shell p-4 space-y-2">
            <div class="text-slate-400 font-mono text-xs uppercase font-semibold tracking-wider">Saída do terminal Python</div>
            <div data-role="trace" class="space-y-1.5 font-mono text-xs sm:text-sm"></div>
          </div>

          <div data-role="win-banner" class="hidden si-feedback si-feedback-success flex flex-wrap items-center justify-between gap-3 fade-in">
            <span class="font-semibold">Polimorfismo comprovado com múltiplas classes!</span>
            <button type="button" data-action="next" class="touch-btn si-btn si-btn-success">
              <span>Próximo cenário</span>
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
    queue = [];
    executionTrace = [];
    const sc = POLY_ARENA_SCENARIOS[idx];

    el('badge').textContent = `Cenário ${idx + 1} de ${POLY_ARENA_SCENARIOS.length} • ${sc.subtitle}`;
    el('title').textContent = sc.title;
    el('desc').textContent = sc.desc;
    el('loop-code').innerHTML = highlightPython(sc.loopCode);
    el('win-banner').classList.add('hidden');

    render();
  }

  function render() {
    const sc = POLY_ARENA_SCENARIOS[idx];
    el('steps').innerHTML = renderStepButtons(
      POLY_ARENA_SCENARIOS,
      idx,
      ctx.state,
      POO_POLY_ARENA_BUCKET,
      'bg-accent text-white border-accent'
    );

    el('variants').innerHTML = sc.variants
      .map(
        (v) => `
      <button type="button" data-add-variant="${v.id}"
        class="touch-btn w-full text-left p-3.5 rounded-xl border border-line-subtle bg-surface hover:border-accent-light transition-all space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono font-bold text-sm sm:text-base text-ink">${escapeHtml(v.className)}</span>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-md border ${v.colorCls}">${escapeHtml(v.tag)}</span>
        </div>
        <pre class="bg-code rounded-lg p-2.5 font-mono text-xs overflow-x-auto">${highlightPython(v.snippet)}</pre>
      </button>
    `
      )
      .join('');

    el('queue-count').textContent = String(queue.length);
    if (queue.length === 0) {
      el('queue-pills').innerHTML =
        '<span class="text-xs text-ink-muted italic self-center">Fila vazia — toque nas classes ao lado para instanciar objetos.</span>';
    } else {
      el('queue-pills').innerHTML = queue
        .map(
          (v, qi) => `
        <button type="button" data-remove-q="${qi}"
          class="px-3 py-1.5 rounded-lg border font-mono text-xs font-semibold ${v.colorCls}"
          title="Toque para remover">
          ${escapeHtml(v.className)} ×
        </button>
      `
        )
        .join('');
    }

    if (executionTrace.length === 0) {
      el('trace').innerHTML = '<div class="text-slate-400">&gt;&gt;&gt; # Clique em "Executar loop polimórfico"</div>';
    } else {
      el('trace').innerHTML = executionTrace
        .map(
          (row, i) => `
        <div class="bg-code-2 border border-white/5 rounded-lg px-3 py-2 flex flex-wrap items-center justify-between gap-2 fade-in">
          <span class="text-slate-400 text-xs">#${i + 1} (${escapeHtml(row.className)})</span>
          <span class="text-emerald-300 font-semibold">${escapeHtml(row.output)}</span>
        </div>
      `
        )
        .join('');
    }

    const done = ctx.state.isCompleted(POO_POLY_ARENA_BUCKET, sc.id);
    el('win-banner').classList.toggle('hidden', !done);
    btnNext.classList.toggle('hidden', !(done && idx < POLY_ARENA_SCENARIOS.length - 1));
  }

  function runSimulation() {
    const sc = POLY_ARENA_SCENARIOS[idx];
    if (queue.length === 0) {
      ctx.showToast('Adicione pelo menos 1 objeto na fila antes de executar.', 'warn');
      return;
    }

    executionTrace = queue.map((v) => ({ className: v.className, output: v.output }));
    const distinctTypes = new Set(queue.map((v) => v.id));

    if (distinctTypes.size >= 2) {
      ctx.state.markCompleted(POO_POLY_ARENA_BUCKET, sc.id);
      ctx.notifyProgress();
    } else {
      ctx.showToast('Dica: adicione pelo menos 2 classes diferentes na fila para observar o polimorfismo.', 'info');
    }
    render();
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const sc = POLY_ARENA_SCENARIOS[idx];

    if (target.dataset.step !== undefined) {
      load(Number(target.dataset.step));
      return;
    }

    if (target.dataset.addVariant) {
      if (queue.length >= 5) {
        ctx.showToast('Limite de 5 objetos na fila atingido.', 'warn');
        return;
      }
      const variant = sc.variants.find((v) => v.id === target.dataset.addVariant);
      if (variant) {
        queue.push(variant);
        executionTrace = [];
        render();
      }
      return;
    }

    if (target.dataset.removeQ !== undefined) {
      queue.splice(Number(target.dataset.removeQ), 1);
      executionTrace = [];
      render();
      return;
    }

    const action = target.dataset.action;
    if (action === 'clear-queue') {
      queue = [];
      executionTrace = [];
      render();
    } else if (action === 'run-loop') {
      runSimulation();
    } else if (action === 'answer') {
      queue = [...sc.variants];
      runSimulation();
    } else if (action === 'next' && idx < POLY_ARENA_SCENARIOS.length - 1) {
      load(idx + 1);
    }
  });

  load(0);
}
