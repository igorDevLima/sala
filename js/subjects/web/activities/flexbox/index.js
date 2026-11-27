import { FLEX_CHALLENGES, FLEX_OPTIONS } from './data.js';

const FLEX_BUCKET = 'flexbox';

export default {
  id: 'flexbox',
  subtitle: 'Atividade 3 • Layout',
  title: 'CSS Flexbox na Prática',
  accent: 'amber',
  icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>`,

  getTotal() {
    return FLEX_CHALLENGES.length;
  },

  getCompletedCount(state) {
    return state.getCompletedSet(FLEX_BUCKET).size;
  },

  mount(container, ctx) {
    let idx = 0;
    let userFlex = { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'flex-start' };

    container.innerHTML = `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle pb-4">
          <div>
            <h2 class="text-2xl font-extrabold text-ink">CSS Flexbox na Prática</h2>
            <p class="text-ink-muted text-sm sm:text-base">Alinhe os blocos coloridos exatamente sobre as zonas-alvo tracejadas usando as propriedades Flexbox.</p>
          </div>
          <button type="button" data-action="answer"
            class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm">
            Gabarito (Professor)
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <div data-role="steps" class="flex flex-wrap items-center gap-2"></div>
          <button type="button" data-action="reset"
            class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-line-strong text-ink font-bold text-sm">
            ↺ Resetar Controles
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-4">
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div data-role="badge" class="text-xs font-bold uppercase tracking-wider text-amber-500"></div>
                <h3 data-role="title" class="text-lg sm:text-xl font-extrabold text-ink"></h3>
              </div>
              <div data-role="pill" class="px-4 py-1.5 rounded-full bg-surface border border-line-strong text-ink-2 font-bold text-sm">
                Ajuste o Flexbox...
              </div>
            </div>

            <div class="relative w-full h-[320px] sm:h-[360px] bg-code border-2 border-line-subtle rounded-2xl p-4 overflow-hidden shadow-inner">
              <div data-role="target-layer" class="absolute inset-4 flex gap-3 pointer-events-none">
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-dashed border-emerald-400/70 bg-emerald-500/10 flex items-center justify-center font-extrabold text-emerald-300/70 text-lg shrink-0">1</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-dashed border-emerald-400/70 bg-emerald-500/10 flex items-center justify-center font-extrabold text-emerald-300/70 text-lg shrink-0">2</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-4 border-dashed border-emerald-400/70 bg-emerald-500/10 flex items-center justify-center font-extrabold text-emerald-300/70 text-lg shrink-0">3</div>
              </div>

              <div data-role="user-layer" class="relative w-full h-full flex gap-3 transition-all duration-300">
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 border-2 border-blue-300/70 shadow-lg flex items-center justify-center font-extrabold text-white text-2xl shrink-0">1</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 border-2 border-amber-200/70 shadow-lg flex items-center justify-center font-extrabold text-white text-2xl shrink-0">2</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-600 border-2 border-purple-200/70 shadow-lg flex items-center justify-center font-extrabold text-white text-2xl shrink-0">3</div>
              </div>
            </div>

            <div data-role="win-banner" class="hidden bg-emerald-500/20 border-2 border-emerald-400 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 fade-in">
              <div class="text-ink font-bold text-base">🎉 Perfeito! Os blocos alinharam exatamente sobre os alvos!</div>
              <button type="button" data-action="next"
                class="touch-btn px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base">
                Próximo Desafio →
              </button>
            </div>

            <div class="bg-code border border-line-subtle rounded-2xl p-4 font-mono text-sm sm:text-base">
              <div class="text-slate-400 text-xs mb-1">/* Código CSS atualizado em tempo real */</div>
              <pre data-role="live-css" class="leading-relaxed text-code-ink whitespace-pre-wrap"></pre>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 space-y-3">
              <div class="font-mono text-sm font-bold text-amber-500">flex-direction:</div>
              <div data-ctrl="flexDirection" class="grid grid-cols-2 gap-2"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 space-y-3">
              <div class="font-mono text-sm font-bold text-accent-light">justify-content:</div>
              <div data-ctrl="justifyContent" class="grid grid-cols-2 gap-2"></div>
            </div>
            <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 space-y-3">
              <div class="font-mono text-sm font-bold text-emerald-500">align-items:</div>
              <div data-ctrl="alignItems" class="grid grid-cols-2 gap-2"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    const el = (role) => container.querySelector(`[data-role="${role}"]`);

    function applyStretch(layer, cfg) {
      layer.style.flexDirection = cfg.flexDirection;
      layer.style.justifyContent = cfg.justifyContent;
      layer.style.alignItems = cfg.alignItems;

      Array.from(layer.children).forEach((box) => {
        if (cfg.alignItems === 'stretch') {
          if (cfg.flexDirection.includes('column')) {
            box.style.width = 'auto';
            box.style.height = '4.5rem';
          } else {
            box.style.height = 'auto';
            box.style.width = '4.5rem';
          }
        } else {
          box.style.width = '';
          box.style.height = '';
        }
      });
    }

    function load(newIdx) {
      idx = newIdx;
      userFlex = { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'flex-start' };
      const ch = FLEX_CHALLENGES[idx];

      el('badge').textContent = `Desafio ${idx + 1} de ${FLEX_CHALLENGES.length}`;
      el('title').textContent = ch.title;
      applyStretch(el('target-layer'), ch.target);

      renderSteps();
      renderControls();
      applyUser();
    }

    function renderSteps() {
      el('steps').innerHTML = FLEX_CHALLENGES.map((c, i) => {
        const done = ctx.state.isCompleted(FLEX_BUCKET, c.id);
        const active = i === idx;
        let cls = 'touch-btn px-4 py-2 rounded-xl font-bold text-sm border-2 ';
        if (active) cls += 'bg-amber-500 text-slate-950 border-amber-300';
        else if (done) cls += 'bg-emerald-500/20 text-emerald-500 border-emerald-500/50';
        else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
        return `<button type="button" data-step="${i}" class="${cls}">${done ? '✓ ' : ''}${i + 1}</button>`;
      }).join('');
    }

    function renderControls() {
      const activeStyles = {
        flexDirection: 'bg-amber-500 text-slate-950 border-amber-300',
        justifyContent: 'bg-accent text-white border-accent-light',
        alignItems: 'bg-emerald-600 text-white border-emerald-400',
      };

      Object.keys(FLEX_OPTIONS).forEach((prop) => {
        const box = container.querySelector(`[data-ctrl="${prop}"]`);
        box.innerHTML = FLEX_OPTIONS[prop]
          .map((val) => {
            const active = userFlex[prop] === val;
            return `
              <button type="button" data-prop="${prop}" data-val="${val}"
                class="touch-btn px-3 py-2.5 rounded-xl font-mono text-xs sm:text-sm font-bold border-2 transition-all ${
                  active ? activeStyles[prop] : 'bg-surface border-line-subtle text-ink-2 hover:border-line-strong'
                }">
                ${val}
              </button>
            `;
          })
          .join('');
      });
    }

    function applyUser() {
      applyStretch(el('user-layer'), userFlex);
      el('live-css').textContent = `.container {
  display: flex;
  flex-direction: ${userFlex.flexDirection};
  justify-content: ${userFlex.justifyContent};
  align-items: ${userFlex.alignItems};
}`;

      const ch = FLEX_CHALLENGES[idx];
      const matched =
        userFlex.flexDirection === ch.target.flexDirection &&
        userFlex.justifyContent === ch.target.justifyContent &&
        userFlex.alignItems === ch.target.alignItems;

      const winBanner = el('win-banner');
      const pill = el('pill');

      if (matched) {
        ctx.state.markCompleted(FLEX_BUCKET, ch.id);
        ctx.notifyProgress();
        renderSteps();
        winBanner.classList.remove('hidden');
        container.querySelector('[data-action="next"]').classList.toggle('hidden', idx >= FLEX_CHALLENGES.length - 1);
        pill.className = 'px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400 text-emerald-500 font-extrabold text-sm';
        pill.textContent = '✓ Alinhado!';
      } else {
        winBanner.classList.add('hidden');
        pill.className = 'px-4 py-1.5 rounded-full bg-surface border border-line-strong text-ink-2 font-bold text-sm';
        pill.textContent = 'Ajuste o Flexbox...';
      }
    }

    container.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target || !container.contains(target)) return;

      if (target.dataset.step !== undefined) {
        load(Number(target.dataset.step));
        return;
      }

      if (target.dataset.prop) {
        userFlex[target.dataset.prop] = target.dataset.val;
        renderControls();
        applyUser();
        return;
      }

      const action = target.dataset.action;
      if (action === 'reset') {
        userFlex = { flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'flex-start' };
        renderControls();
        applyUser();
      } else if (action === 'next' && idx < FLEX_CHALLENGES.length - 1) {
        load(idx + 1);
      } else if (action === 'answer') {
        userFlex = { ...FLEX_CHALLENGES[idx].target };
        renderControls();
        applyUser();
        ctx.showToast('Gabarito aplicado (Modo Professor)', 'warn');
      }
    });

    load(0);
  },
};
