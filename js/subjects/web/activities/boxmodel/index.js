import { BM_CHALLENGES, BM_OPTIONS, BM_DEFAULT_USER } from './data.js';

const BM_BUCKET = 'boxmodel';

export default {
  id: 'boxmodel',
  subtitle: 'Atividade 4 • CSS',
  title: 'CSS Box Model & Estilização',
  accent: 'purple',
  icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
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
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle pb-4">
          <div>
            <h2 class="text-2xl font-extrabold text-ink">CSS Box Model &amp; Estilização</h2>
            <p class="text-ink-muted text-sm sm:text-base">Reproduza o cartão Alvo ajustando margem, borda, preenchimento, cantos arredondados e cores.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button type="button" data-action="layers"
              class="touch-btn px-4 py-2 rounded-xl bg-surface-2 border border-emerald-500/50 text-emerald-500 font-bold text-sm">
              👁️ Camadas Box Model: ON
            </button>
            <button type="button" data-action="answer"
              class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm">
              Gabarito (Professor)
            </button>
          </div>
        </div>

        <div data-role="steps" class="flex flex-wrap items-center gap-2"></div>

        <div class="flex flex-wrap items-center gap-4 bg-surface-2/60 border border-line-subtle rounded-2xl px-4 py-3 text-xs sm:text-sm font-bold">
          <span class="text-ink-muted">Camadas do Box Model:</span>
          <span class="flex items-center gap-1.5 text-amber-500"><span class="w-4 h-4 rounded bg-amber-500/35 border border-amber-400 inline-block"></span> Margin (Margem externa)</span>
          <span class="flex items-center gap-1.5 text-purple-500"><span class="w-4 h-4 rounded bg-purple-500/40 border-2 border-purple-400 inline-block"></span> Border (Borda)</span>
          <span class="flex items-center gap-1.5 text-emerald-500"><span class="w-4 h-4 rounded bg-emerald-500/35 border border-emerald-400 inline-block"></span> Padding (Preenchimento interno)</span>
          <span class="flex items-center gap-1.5 text-accent-light"><span class="w-4 h-4 rounded bg-accent inline-block"></span> Content (Conteúdo)</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div data-role="target-wrap" class="bg-code border-2 border-line-subtle rounded-2xl p-4 flex flex-col">
            <div class="flex items-center justify-between mb-3">
              <span class="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-extrabold text-sm">🎯 CARTÃO ALVO (Referência)</span>
              <span data-role="target-name" class="text-xs text-slate-400 font-semibold"></span>
            </div>
            <div class="flex-1 min-h-[220px] rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center p-3 overflow-auto">
              <div data-role="target-margin" class="inline-block transition-all">
                <div data-role="target-card" class="font-bold text-center transition-all">
                  <div class="text-lg font-extrabold">Cartão Web</div>
                  <div class="text-xs opacity-90 mt-1">Box Model CSS</div>
                </div>
              </div>
            </div>
          </div>

          <div data-role="user-wrap" class="bg-code border-2 border-accent/60 rounded-2xl p-4 flex flex-col">
            <div class="flex items-center justify-between mb-3">
              <span class="px-3 py-1 rounded-lg bg-accent/25 text-sky-200 font-extrabold text-sm">🛠️ SEU CÓDIGO (Ao vivo)</span>
              <button type="button" data-action="reset"
                class="text-xs font-bold text-slate-300 hover:text-white px-3 py-1 rounded-lg bg-slate-800">↺ Resetar</button>
            </div>
            <div class="flex-1 min-h-[220px] rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-center p-3 overflow-auto">
              <div data-role="user-margin" class="inline-block transition-all">
                <div data-role="user-card" class="font-bold text-center transition-all">
                  <div class="text-lg font-extrabold">Cartão Web</div>
                  <div class="text-xs opacity-90 mt-1">Box Model CSS</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-emerald-500">padding: <span data-val-label="padding" class="text-ink"></span></div>
              <div data-ctrl="padding" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-amber-500">margin: <span data-val-label="margin" class="text-ink"></span></div>
              <div data-ctrl="margin" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-purple-500">border-width: <span data-val-label="borderWidth" class="text-ink"></span></div>
              <div data-ctrl="borderWidth" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-accent-light">border-radius: <span data-val-label="borderRadius" class="text-ink"></span></div>
              <div data-ctrl="borderRadius" class="grid grid-cols-4 gap-1.5"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-ink">background-color:</div>
              <div data-ctrl="bg" class="flex flex-wrap gap-2"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-3.5 space-y-2">
              <div class="font-mono text-sm font-bold text-ink">color (texto):</div>
              <div data-ctrl="color" class="flex flex-wrap gap-2"></div>
            </div>
          </div>

          <div class="lg:col-span-4 space-y-4">
            <div class="bg-code border border-line-subtle rounded-2xl p-4 font-mono text-sm text-code-ink">
              <div class="text-slate-400 text-xs mb-1">/* Seu CSS gerado */</div>
              <pre data-role="live-css" class="leading-relaxed whitespace-pre-wrap"></pre>
            </div>

            <button type="button" data-action="check"
              class="touch-btn w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-lg shadow-lg shadow-emerald-600/25">
              ✓ Verificar Estilização
            </button>

            <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 text-sm space-y-2"></div>
          </div>
        </div>
      </div>
    `;

    const el = (role) => container.querySelector(`[data-role="${role}"]`);

    function applyStyleToBox(marginEl, cardEl, cfg) {
      marginEl.style.padding = cfg.margin;
      marginEl.className = showLayers && cfg.margin !== '0px'
        ? 'inline-block rounded-xl bm-margin-layer transition-all'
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
        ? 'md:col-span-2 bg-code border-2 border-purple-500/60 rounded-2xl p-4 flex flex-col'
        : 'bg-code border-2 border-accent/60 rounded-2xl p-4 flex flex-col';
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
        let cls = 'touch-btn px-4 py-2 rounded-xl font-bold text-sm border-2 ';
        if (active) cls += 'bg-purple-600 text-white border-purple-400';
        else if (done) cls += 'bg-emerald-500/20 text-emerald-500 border-emerald-500/50';
        else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
        const label = c.target === null ? '🎨 Modo Livre' : `${done ? '✓ ' : ''}Desafio ${i + 1}`;
        return `<button type="button" data-step="${i}" class="${cls}">${label}</button>`;
      }).join('');
    }

    function renderControls() {
      ['padding', 'margin', 'borderWidth', 'borderRadius'].forEach((prop) => {
        container.querySelector(`[data-val-label="${prop}"]`).textContent = user[prop];
        container.querySelector(`[data-ctrl="${prop}"]`).innerHTML = BM_OPTIONS[prop]
          .map((v) => {
            const active = user[prop] === v;
            return `<button type="button" data-prop="${prop}" data-val="${v}"
              class="touch-btn rounded-xl font-mono text-xs sm:text-sm font-bold border-2 ${
                active ? 'bg-accent text-white border-accent-light' : 'bg-surface text-ink-2 border-line-subtle hover:border-line-strong'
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
                class="touch-btn px-3 py-2 rounded-xl border-2 flex items-center gap-2 text-xs font-bold ${
                  active ? 'border-accent bg-surface-2 text-ink ring-2 ring-accent/40' : 'border-line-subtle bg-surface text-ink-2'
                }">
                <span class="w-5 h-5 rounded-full border border-slate-400" style="background:${c.val}"></span>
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
        target.textContent = showLayers ? '👁️ Camadas Box Model: ON' : '👁️ Camadas Box Model: OFF';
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
          fb.className = 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink font-bold';
          fb.innerHTML = '🎉 <strong>Perfeito!</strong> Seu cartão está idêntico ao alvo em todas as propriedades do Box Model!';
        } else {
          fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold';
          fb.innerHTML = `⚠️ <strong>Quase lá!</strong> Ajuste as seguintes propriedades:<br/><span class="font-mono text-xs sm:text-sm">${diffs.join(' • ')}</span>`;
        }
        fb.classList.remove('hidden');
      }
    });

    load(0);
  },
};
