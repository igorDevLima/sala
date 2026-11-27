import { UI_ICONS } from '../../../../core/utils.js';
import { BM_CHALLENGES, BM_OPTIONS, BM_DEFAULT_USER } from './data.js';

const BM_BUCKET = 'boxmodel';

export default {
  id: 'boxmodel',
  subtitle: 'Atividade 4 • CSS',
  title: 'CSS Box Model & Estilização',
  accent: 'purple',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>`,

  getTotal() {
    return BM_CHALLENGES.filter((c) => c.target !== null).length;
  },

  getCompletedCount(state) {
    return state.getCompletedSet(BM_BUCKET).size;
  },

  mount(container, ctx) {
    let idx = 0;
    let showLayers = true;
    let user = { ...BM_DEFAULT_USER };

    container.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-start sm:items-center justify-between gap-3 border-b border-line-subtle pb-4">
          <div class="space-y-0.5">
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">CSS Box Model &amp; Estilização</h2>
            <p class="text-ink-muted text-sm">Reproduza o cartão alvo ajustando margem, borda, preenchimento, cantos e cores.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-action="layers" class="touch-btn si-btn si-btn-secondary">
              ${UI_ICONS.eye}
              <span data-role="layers-label">Camadas: ON</span>
            </button>
            <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
              ${UI_ICONS.teacher}
              <span>Gabarito</span>
            </button>
          </div>
        </div>

        <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>

        <div class="si-subpanel px-4 py-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium">
          <span class="text-ink-muted font-semibold">Camadas:</span>
          <span class="flex items-center gap-1.5 text-ink-2"><span class="w-3.5 h-3.5 rounded bg-amber-500/35 border border-amber-500 inline-block"></span> Margin</span>
          <span class="flex items-center gap-1.5 text-ink-2"><span class="w-3.5 h-3.5 rounded bg-purple-500/35 border-2 border-purple-500 inline-block"></span> Border</span>
          <span class="flex items-center gap-1.5 text-ink-2"><span class="w-3.5 h-3.5 rounded bg-emerald-500/35 border border-emerald-500 inline-block"></span> Padding</span>
          <span class="flex items-center gap-1.5 text-ink-2"><span class="w-3.5 h-3.5 rounded bg-accent inline-block"></span> Content</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div data-role="target-wrap" class="si-code-shell flex flex-col">
            <div class="si-code-bar">
              <span class="text-xs font-semibold uppercase tracking-wider text-emerald-300">Cartão alvo (Referência)</span>
              <span data-role="target-name" class="text-xs text-slate-400 font-medium"></span>
            </div>
            <div class="flex-1 min-h-[210px] flex items-center justify-center p-4 overflow-auto">
              <div data-role="target-margin" class="inline-block transition-all">
                <div data-role="target-card" class="font-bold text-center transition-all">
                  <div class="text-base sm:text-lg font-bold">Cartão Web</div>
                  <div class="text-xs opacity-90 mt-0.5">Box Model CSS</div>
                </div>
              </div>
            </div>
          </div>

          <div data-role="user-wrap" class="si-code-shell border-accent/60 flex flex-col">
            <div class="si-code-bar">
              <span class="text-xs font-semibold uppercase tracking-wider text-sky-300">Seu cartão (Ao vivo)</span>
              <button type="button" data-action="reset"
                class="text-xs font-semibold text-slate-300 hover:text-white px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 inline-flex items-center gap-1">
                ${UI_ICONS.reset}
                <span>Resetar</span>
              </button>
            </div>
            <div class="flex-1 min-h-[210px] flex items-center justify-center p-4 overflow-auto">
              <div data-role="user-margin" class="inline-block transition-all">
                <div data-role="user-card" class="font-bold text-center transition-all">
                  <div class="text-base sm:text-lg font-bold">Cartão Web</div>
                  <div class="text-xs opacity-90 mt-0.5">Box Model CSS</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-status-success-ink">padding: <span data-val-label="padding" class="text-ink"></span></div>
              <div data-ctrl="padding" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-status-warn-ink">margin: <span data-val-label="margin" class="text-ink"></span></div>
              <div data-ctrl="margin" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-ink">border-width: <span data-val-label="borderWidth" class="text-ink-2"></span></div>
              <div data-ctrl="borderWidth" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-accent-light">border-radius: <span data-val-label="borderRadius" class="text-ink"></span></div>
              <div data-ctrl="borderRadius" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-ink">background-color:</div>
              <div data-ctrl="bg" class="flex flex-wrap gap-1.5"></div>
            </div>
            <div class="si-subpanel p-3.5 space-y-2">
              <div class="font-mono text-xs sm:text-sm font-bold text-ink">color (texto):</div>
              <div data-ctrl="color" class="flex flex-wrap gap-1.5"></div>
            </div>
          </div>

          <div class="lg:col-span-4 space-y-3">
            <div class="si-code-shell">
              <div class="si-code-bar">
                <span class="font-mono text-xs text-slate-300 font-semibold">cartao.css</span>
              </div>
              <pre data-role="live-css" class="p-4 font-mono text-sm text-code-ink leading-relaxed whitespace-pre-wrap"></pre>
            </div>

            <button type="button" data-action="check" class="touch-btn si-btn si-btn-success si-btn-lg w-full">
              ${UI_ICONS.check}
              <span>Verificar estilização</span>
            </button>

            <div data-role="feedback" class="hidden si-feedback space-y-1"></div>
          </div>
        </div>
      </div>
    `;

    const el = (role) => container.querySelector(`[data-role="${role}"]`);

    function applyStyleToBox(marginEl, cardEl, cfg) {
      marginEl.style.padding = cfg.margin;
      marginEl.className = showLayers && cfg.margin !== '0px'
        ? 'inline-block rounded-lg bm-margin-layer transition-all'
        : 'inline-block transition-all';

      cardEl.style.padding = cfg.padding;
      cardEl.style.borderWidth = cfg.borderWidth;
      cardEl.style.borderStyle = 'solid';
      cardEl.style.borderColor = '#a855f7';
      cardEl.style.borderRadius = cfg.borderRadius;
      cardEl.style.backgroundColor = cfg.bg;
      cardEl.style.color = cfg.color;
      cardEl.style.outline = showLayers && cfg.padding !== '0px' ? '2px dashed rgba(16, 185, 129, 0.7)' : 'none';
      cardEl.style.outlineOffset = '-6px';
    }

    function load(newIdx) {
      idx = newIdx;
      const ch = BM_CHALLENGES[idx];
      const isFree = ch.target === null;

      el('target-wrap').classList.toggle('hidden', isFree);
      el('user-wrap').className = isFree
        ? 'md:col-span-2 si-code-shell border-accent/60 flex flex-col'
        : 'si-code-shell border-accent/60 flex flex-col';
      container.querySelector('[data-action="check"]').classList.toggle('hidden', isFree);
      container.querySelector('[data-action="answer"]').classList.toggle('hidden', isFree);
      el('feedback').classList.add('hidden');

      if (!isFree) {
        el('target-name').textContent = ch.name;
        applyStyleToBox(el('target-margin'), el('target-card'), ch.target);
      }

      renderSteps();
      renderControls();
      applyUser();
    }

    function renderSteps() {
      el('steps').innerHTML = BM_CHALLENGES.map((c, i) => {
        const done = ctx.state.isCompleted(BM_BUCKET, c.id);
        const active = i === idx;
        let cls = 'touch-btn px-3.5 py-1.5 rounded-lg font-semibold text-sm tabular-nums border inline-flex items-center gap-1.5 ';
        if (active) cls += 'bg-accent text-white border-accent';
        else if (done) cls += 'si-badge-success';
        else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
        const label = c.target === null ? 'Modo Livre' : `Desafio ${i + 1}`;
        return `<button type="button" data-step="${i}" class="${cls}">${done ? UI_ICONS.check : ''}<span>${label}</span></button>`;
      }).join('');
    }

    function renderControls() {
      ['padding', 'margin', 'borderWidth', 'borderRadius'].forEach((prop) => {
        container.querySelector(`[data-val-label="${prop}"]`).textContent = user[prop];
        container.querySelector(`[data-ctrl="${prop}"]`).innerHTML = BM_OPTIONS[prop]
          .map((v) => {
            const active = user[prop] === v;
            return `<button type="button" data-prop="${prop}" data-val="${v}"
              class="touch-btn rounded-lg font-mono text-xs sm:text-sm font-semibold border ${
                active ? 'bg-accent text-white border-accent' : 'bg-surface text-ink-2 border-line-subtle hover:border-line-strong'
              }">${v}</button>`;
          })
          .join('');
      });

      ['bg', 'color'].forEach((prop) => {
        container.querySelector(`[data-ctrl="${prop}"]`).innerHTML = BM_OPTIONS[prop]
          .map((c) => {
            const active = user[prop] === c.val;
            return `
              <button type="button" data-prop="${prop}" data-val="${c.val}"
                class="touch-btn px-2.5 py-1.5 rounded-lg border flex items-center gap-2 text-xs font-semibold ${
                  active ? 'border-accent bg-surface text-ink ring-2 ring-accent/35' : 'border-line-subtle bg-surface/70 text-ink-2 hover:border-line-strong'
                }">
                <span class="w-4 h-4 rounded-full border border-line-strong shrink-0" style="background:${c.val}"></span>
                ${c.label}
              </button>
            `;
          })
          .join('');
      });
    }

    function applyUser() {
      applyStyleToBox(el('user-margin'), el('user-card'), user);
      el('live-css').textContent = `.cartao {
  padding: ${user.padding};
  margin: ${user.margin};
  border: ${user.borderWidth} solid #a855f7;
  border-radius: ${user.borderRadius};
  background-color: ${user.bg};
  color: ${user.color};
}`;
    }

    container.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target || !container.contains(target)) return;

      if (target.dataset.step !== undefined) {
        load(Number(target.dataset.step));
        return;
      }

      if (target.dataset.prop) {
        user[target.dataset.prop] = target.dataset.val;
        el('feedback').classList.add('hidden');
        renderControls();
        applyUser();
        return;
      }

      const action = target.dataset.action;
      const ch = BM_CHALLENGES[idx];

      if (action === 'layers') {
        showLayers = !showLayers;
        el('layers-label').textContent = showLayers ? 'Camadas: ON' : 'Camadas: OFF';
        if (ch.target) applyStyleToBox(el('target-margin'), el('target-card'), ch.target);
        applyUser();
      } else if (action === 'reset') {
        user = { ...BM_DEFAULT_USER };
        el('feedback').classList.add('hidden');
        renderControls();
        applyUser();
      } else if (action === 'answer' && ch.target) {
        user = { ...ch.target };
        renderControls();
        applyUser();
        ctx.showToast('Gabarito aplicado (Modo Professor)', 'warn');
      } else if (action === 'check' && ch.target) {
        const labels = {
          padding: 'padding',
          margin: 'margin',
          borderWidth: 'border-width',
          borderRadius: 'border-radius',
          bg: 'background-color',
          color: 'color (texto)',
        };
        const diffs = Object.keys(labels).filter((k) => user[k] !== ch.target[k]).map((k) => labels[k]);
        const fb = el('feedback');
        if (diffs.length === 0) {
          ctx.state.markCompleted(BM_BUCKET, ch.id);
          ctx.notifyProgress();
          renderSteps();
          fb.className = 'si-feedback si-feedback-success fade-in';
          fb.innerHTML = '<strong>Perfeito!</strong> Seu cartão corresponde exatamente ao modelo alvo.';
        } else {
          fb.className = 'si-feedback si-feedback-warn fade-in';
          fb.innerHTML = `<strong>Ajuste pendente:</strong> revise as propriedades:<br/><span class="font-mono text-xs sm:text-sm">${diffs.join(' • ')}</span>`;
        }
        fb.classList.remove('hidden');
      }
    });

    load(0);
  },
};
