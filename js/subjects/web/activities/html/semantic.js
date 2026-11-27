import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { SEMANTIC_ZONES } from './data.js';

export const HTML_SEMANTIC_BUCKET = 'html.semantic';

export function mountHtmlSemantic(container, ctx) {
  let selectedZone = null;
  let solved = {};

  SEMANTIC_ZONES.forEach((z) => {
    if (ctx.state.isCompleted(HTML_SEMANTIC_BUCKET, z.id)) solved[z.id] = true;
  });

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-ink-2 text-sm">
          <strong class="text-ink">Como praticar:</strong> Selecione uma região do layout e associe à tag HTML5 correspondente.
        </p>
        <div class="flex items-center gap-2">
          <button type="button" data-action="reset" class="touch-btn si-btn si-btn-secondary">
            ${UI_ICONS.reset}
            <span>Reiniciar</span>
          </button>
          <button type="button" data-action="answer" class="touch-btn si-btn si-btn-teacher">
            ${UI_ICONS.teacher}
            <span>Gabarito</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8 si-code-shell p-4 sm:p-5 space-y-2.5">
          <div class="text-xs font-mono text-slate-400">&lt;body&gt;</div>
          <button type="button" data-zone="header" class="semantic-zone touch-btn w-full p-3.5 rounded-xl border text-left transition-all"></button>
          <button type="button" data-zone="nav" class="semantic-zone touch-btn w-full p-3 rounded-xl border text-left transition-all"></button>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <div class="md:col-span-8 bg-code-2/60 border border-dashed border-slate-700 rounded-xl p-2.5 space-y-2.5">
              <button type="button" data-zone="main" class="semantic-zone touch-btn w-full p-3 rounded-xl border text-left transition-all"></button>
              <button type="button" data-zone="article" class="semantic-zone touch-btn w-full p-3.5 rounded-xl border text-left transition-all"></button>
            </div>
            <button type="button" data-zone="aside" class="md:col-span-4 semantic-zone touch-btn w-full h-full min-h-[136px] p-3.5 rounded-xl border text-left flex flex-col justify-center transition-all"></button>
          </div>
          <button type="button" data-zone="footer" class="semantic-zone touch-btn w-full p-3.5 rounded-xl border text-left transition-all"></button>
          <div class="text-xs font-mono text-slate-400">&lt;/body&gt;</div>
        </div>

        <div class="lg:col-span-4 space-y-4">
          <div class="si-subpanel p-4 space-y-3">
            <div class="text-xs font-semibold uppercase tracking-wider text-status-success-ink">Tags semânticas</div>
            <p data-role="hint" class="text-sm text-ink-2">Toque em uma região do wireframe à esquerda para iniciar.</p>
            <div data-role="bank" class="grid grid-cols-2 gap-2"></div>
          </div>
          <div data-role="feedback" class="hidden si-feedback"></div>
        </div>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);

  function render() {
    SEMANTIC_ZONES.forEach((z) => {
      const zoneBtn = container.querySelector(`[data-zone="${z.id}"]`);
      const isSolved = !!solved[z.id];
      const isSelected = selectedZone === z.id;
      const asidePrefix = z.id === 'aside' ? 'md:col-span-4 min-h-[136px] flex flex-col justify-center ' : '';

      if (isSolved) {
        zoneBtn.className = `${asidePrefix}semantic-zone touch-btn w-full p-3.5 rounded-xl border text-left transition-all bg-emerald-950/50 border-emerald-500/60`;
        zoneBtn.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold text-emerald-300 text-sm sm:text-base flex items-center gap-1.5">${UI_ICONS.check}<span>${z.label}</span></span>
            <span class="font-mono text-xs px-2 py-0.5 rounded-md bg-emerald-900/80 text-emerald-200 font-semibold">${escapeHtml(z.tag)}</span>
          </div>
          <div class="font-mono text-xs text-slate-300 mt-2 bg-code px-2.5 py-1.5 rounded-lg overflow-x-auto border border-white/5">${escapeHtml(z.code)}</div>
        `;
      } else {
        zoneBtn.className = `${asidePrefix}semantic-zone touch-btn w-full p-3.5 rounded-xl border text-left transition-all ${
          isSelected
            ? 'bg-accent/20 border-accent-light ring-2 ring-accent/35'
            : 'bg-code-2 border-dashed border-slate-600 hover:border-slate-400'
        }`;
        zoneBtn.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-semibold text-white text-sm sm:text-base">${z.label}</span>
            <span class="text-[11px] font-mono px-2 py-0.5 rounded-md ${isSelected ? 'bg-accent text-white font-semibold' : 'bg-slate-800 text-slate-300'}">${isSelected ? 'Selecionado' : 'Selecionar'}</span>
          </div>
          <div class="text-xs text-slate-400 mt-1">${z.desc}</div>
        `;
      }
    });

    el('bank').innerHTML = SEMANTIC_ZONES.map((z) => {
      const used = !!solved[z.id];
      return `
        <button type="button" data-tag="${escapeHtml(z.tag)}" ${used ? 'disabled' : ''}
          class="touch-btn px-3 py-2.5 rounded-lg font-mono font-bold text-sm border transition-all ${
            used
              ? 'bg-emerald-950/35 border-emerald-500/30 text-status-success-ink opacity-60 cursor-default'
              : 'bg-code hover:border-accent-light border-line-strong text-code-ink'
          }">
          ${escapeHtml(z.tag)}
        </button>
      `;
    }).join('');
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const fb = el('feedback');

    if (target.dataset.zone) {
      const zoneId = target.dataset.zone;
      if (solved[zoneId]) return;
      selectedZone = zoneId;
      const z = SEMANTIC_ZONES.find((x) => x.id === zoneId);
      el('hint').innerHTML = `Região selecionada: <strong class="text-accent-light">${z.label}</strong>. Escolha a tag abaixo:`;
      fb.classList.add('hidden');
      render();
      return;
    }

    if (target.dataset.tag) {
      const tag = target.textContent.trim();
      if (!selectedZone) {
        fb.className = 'si-feedback si-feedback-warn fade-in';
        fb.textContent = 'Selecione primeiro uma das regiões do wireframe à esquerda.';
        fb.classList.remove('hidden');
        return;
      }

      const z = SEMANTIC_ZONES.find((x) => x.id === selectedZone);
      if (z.tag === tag) {
        solved[z.id] = true;
        ctx.state.markCompleted(HTML_SEMANTIC_BUCKET, z.id);
        ctx.notifyProgress();
        selectedZone = null;

        const allDone = Object.keys(solved).length === SEMANTIC_ZONES.length;
        fb.className = 'si-feedback si-feedback-success fade-in';
        fb.innerHTML = allDone
          ? '<strong>Estrutura completa!</strong> Todas as 6 regiões semânticas HTML5 foram montadas corretamente.'
          : `<strong>Correto!</strong> ${escapeHtml(z.tag)} representa: ${z.label}.`;
        fb.classList.remove('hidden');
        el('hint').textContent = allDone ? 'Todas as regiões foram concluídas.' : 'Toque na próxima região para continuar.';
        render();
      } else {
        fb.className = 'si-feedback si-feedback-error fade-in';
        fb.textContent = `${tag} não corresponde à região "${z.label}". Tente outra tag.`;
        fb.classList.remove('hidden');
      }
      return;
    }

    const action = target.dataset.action;
    if (action === 'reset') {
      solved = {};
      selectedZone = null;
      el('hint').textContent = 'Toque em uma região do wireframe à esquerda para iniciar.';
      fb.classList.add('hidden');
      render();
    } else if (action === 'answer') {
      SEMANTIC_ZONES.forEach((z) => {
        solved[z.id] = true;
      });
      selectedZone = null;
      render();
      fb.className = 'si-feedback si-feedback-warn fade-in';
      fb.textContent = 'Gabarito exibido (Modo Professor): todas as 6 áreas semânticas reveladas.';
      fb.classList.remove('hidden');
    }
  });

  render();
}
