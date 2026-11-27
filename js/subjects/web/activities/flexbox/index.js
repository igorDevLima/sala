import { UI_ICONS } from '../../../../core/utils.js';
import { FLEX_CHALLENGES, FLEX_OPTIONS } from './data.js';

const FLEX_BUCKET = 'flexbox';

export default {
  id: 'flexbox',
  subtitle: 'Atividade 3 • Layout',
  title: 'CSS Flexbox na Prática',
  accent: 'amber',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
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
        <div class="flex flex-wrap items-start sm:items-center justify-between gap-3 border-b border-line-subtle pb-4">
          <div class="space-y-0.5">
            <h2 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">CSS Flexbox na Prática</h2>
            <p class="text-ink-muted text-sm">Alinhe os blocos numerados sobre as zonas-alvo usando propriedades Flexbox.</p>
          </div>
          <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
            ${UI_ICONS.teacher}
            <span>Gabarito</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>
          <button type="button" data-action="reset" class="touch-btn si-btn si-btn-secondary">
            ${UI_ICONS.reset}
            <span>Resetar controles</span>
          </button>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-4">
            <div class="si-subpanel p-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div data-role="badge" class="text-xs font-semibold uppercase tracking-wider text-accent-light"></div>
                <h3 data-role="title" class="font-display text-base sm:text-lg font-bold text-ink"></h3>
              </div>
              <div data-role="pill" class="px-3 py-1 rounded-md bg-surface border border-line-subtle text-ink-2 font-semibold text-xs sm:text-sm">
                Ajuste o Flexbox
              </div>
            </div>

            <div class="si-code-shell relative w-full h-[300px] sm:h-[340px] p-4 overflow-hidden">
              <div data-role="target-layer" class="absolute inset-4 flex gap-3 pointer-events-none">
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-dashed border-emerald-400/65 bg-emerald-500/10 flex items-center justify-center font-mono font-bold text-emerald-300/75 text-base shrink-0">1</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-dashed border-emerald-400/65 bg-emerald-500/10 flex items-center justify-center font-mono font-bold text-emerald-300/75 text-base shrink-0">2</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border-2 border-dashed border-emerald-400/65 bg-emerald-500/10 flex items-center justify-center font-mono font-bold text-emerald-300/75 text-base shrink-0">3</div>
              </div>

              <div data-role="user-layer" class="relative w-full h-full flex gap-3 transition-all duration-300">
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#2f6fed] border border-white/25 shadow-sm flex items-center justify-center font-display font-bold text-white text-xl shrink-0">1</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#0d9488] border border-white/25 shadow-sm flex items-center justify-center font-display font-bold text-white text-xl shrink-0">2</div>
                <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#d97706] border border-white/25 shadow-sm flex items-center justify-center font-display font-bold text-white text-xl shrink-0">3</div>
              </div>
            </div>

            <div data-role="win-banner" class="hidden si-feedback si-feedback-success flex flex-wrap items-center justify-between gap-3 fade-in">
              <div class="flex items-center gap-2 font-semibold">
                <span class="text-status-success-ink">${UI_ICONS.check}</span>
                <span>Alinhamento concluído com sucesso!</span>
              </div>
              <button type="button" data-action="next" class="touch-btn si-btn si-btn-success">
                <span>Próximo desafio</span>
                ${UI_ICONS.arrowRight}
              </button>
            </div>

            <div class="si-code-shell">
              <div class="si-code-bar">
                <span class="font-mono text-xs text-slate-300 font-semibold">layout.css</span>
                <span class="text-xs text-slate-400">Gerado em tempo real</span>
              </div>
              <pre data-role="live-css" class="p-4 font-mono text-sm leading-relaxed text-code-ink whitespace-pre-wrap"></pre>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-3">
            <div class="si-subpanel p-4 space-y-2.5">
              <div class="font-mono text-xs sm:text-sm font-bold text-status-warn-ink">flex-direction</div>
              <div data-ctrl="flexDirection" class="grid grid-cols-2 gap-2"></div>
            </div>
            <div class="si-subpanel p-4 space-y-2.5">
              <div class="font-mono text-xs sm:text-sm font-bold text-accent-light">justify-content</div>
              <div data-ctrl="justifyContent" class="grid grid-cols-2 gap-2"></div>
            </div>
            <div class="si-subpanel p-4 space-y-2.5">
              <div class="font-mono text-xs sm:text-sm font-bold text-status-success-ink">align-items</div>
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
        let cls = 'touch-btn px-3.5 py-1.5 rounded-lg font-semibold text-sm tabular-nums border inline-flex items-center gap-1.5 ';
        if (active) cls += 'bg-accent text-white border-accent';
        else if (done) cls += 'si-badge-success';
        else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
        return `<button type="button" data-step="${i}" class="${cls}">${done ? UI_ICONS.check : ''}<span>${i + 1}</span></button>`;
      }).join('');
    }

    function renderControls() {
      const activeStyles = {
        flexDirection: 'bg-status-warn text-slate-950 border-status-warn',
        justifyContent: 'bg-accent text-white border-accent',
        alignItems: 'bg-status-success text-white border-status-success',
      };

      Object.keys(FLEX_OPTIONS).forEach((prop) => {
        const box = container.querySelector(`[data-ctrl="${prop}"]`);
        box.innerHTML = FLEX_OPTIONS[prop]
          .map((val) => {
            const active = userFlex[prop] === val;
            return `
              <button type="button" data-prop="${prop}" data-val="${val}"
                class="touch-btn px-3 py-2 rounded-lg font-mono text-xs sm:text-sm font-semibold border transition-all ${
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
        pill.className = 'px-3 py-1 rounded-md si-badge-success font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5';
        pill.innerHTML = `${UI_ICONS.check}<span>Alinhado</span>`;
      } else {
        winBanner.classList.add('hidden');
        pill.className = 'px-3 py-1 rounded-md bg-surface border border-line-subtle text-ink-2 font-semibold text-xs sm:text-sm';
        pill.textContent = 'Ajuste o Flexbox';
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
