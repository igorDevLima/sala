import { escapeHtml } from '../../../../core/utils.js';
import { SEMANTIC_ZONES } from './data.js';

export const HTML_SEMANTIC_BUCKET = 'html.semantic';

export function mountHtmlSemantic(container, ctx) {
  let selectedZone = null;
  let solved = {};

  // Sincroniza estado já resolvido na sessão
  SEMANTIC_ZONES.forEach((z) => {
    if (ctx.state.isCompleted(HTML_SEMANTIC_BUCKET, z.id)) solved[z.id] = true;
  });

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <p class="text-ink-2 text-sm sm:text-base">
          <strong>Como jogar:</strong> Toque em uma área do wireframe abaixo e depois toque na tag HTML5 semântica correspondente.
        </p>
        <div class="flex items-center gap-2">
          <button type="button" data-action="reset"
            class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-line-strong text-ink font-bold text-sm">
            ↺ Reiniciar
          </button>
          <button type="button" data-action="answer"
            class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm">
            Gabarito (Professor)
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-8 bg-code border-2 border-line-subtle rounded-2xl p-4 sm:p-5 space-y-3">
          <div class="text-xs font-mono text-slate-400 mb-1">&lt;body&gt;</div>
          <button type="button" data-zone="header" class="semantic-zone touch-btn w-full p-4 rounded-xl border-2 text-left transition-all"></button>
          <button type="button" data-zone="nav" class="semantic-zone touch-btn w-full p-3.5 rounded-xl border-2 text-left transition-all"></button>
          <div class="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div class="md:col-span-8 bg-slate-900/70 border-2 border-dashed border-slate-700 rounded-xl p-3 space-y-3">
              <button type="button" data-zone="main" class="semantic-zone touch-btn w-full p-3.5 rounded-xl border-2 text-left transition-all"></button>
              <button type="button" data-zone="article" class="semantic-zone touch-btn w-full p-4 rounded-xl border-2 text-left transition-all"></button>
            </div>
            <button type="button" data-zone="aside" class="md:col-span-4 semantic-zone touch-btn w-full h-full min-h-[140px] p-4 rounded-xl border-2 text-left flex flex-col justify-center transition-all"></button>
          </div>
          <button type="button" data-zone="footer" class="semantic-zone touch-btn w-full p-4 rounded-xl border-2 text-left transition-all"></button>
          <div class="text-xs font-mono text-slate-400 mt-1">&lt;/body&gt;</div>
        </div>

        <div class="lg:col-span-4 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4 space-y-3">
            <div class="text-sm font-bold text-emerald-500 uppercase tracking-wider">Escolha a Tag Semântica</div>
            <p data-role="hint" class="text-sm text-ink-2">Toque em uma área do site à esquerda para começar.</p>
            <div data-role="bank" class="grid grid-cols-2 gap-2.5"></div>
          </div>
          <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 text-sm sm:text-base"></div>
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
      const asidePrefix = z.id === 'aside' ? 'md:col-span-4 min-h-[140px] flex flex-col justify-center ' : '';

      if (isSolved) {
        zoneBtn.className = `${asidePrefix}semantic-zone touch-btn w-full p-4 rounded-xl border-2 text-left transition-all bg-emerald-500/20 border-emerald-400`;
        zoneBtn.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-emerald-300 text-base">✓ ${z.label}</span>
            <span class="font-mono text-xs sm:text-sm px-2.5 py-1 rounded-lg bg-emerald-900/80 text-emerald-200 font-bold">${escapeHtml(z.tag)}</span>
          </div>
          <div class="font-mono text-xs text-emerald-100/90 mt-2 bg-slate-950/60 px-3 py-1.5 rounded-lg overflow-x-auto">${escapeHtml(z.code)}</div>
        `;
      } else {
        zoneBtn.className = `${asidePrefix}semantic-zone touch-btn w-full p-4 rounded-xl border-2 text-left transition-all ${
          isSelected
            ? 'bg-accent/25 border-accent ring-4 ring-accent/30'
            : 'bg-slate-900 border-dashed border-slate-600 hover:border-slate-400'
        }`;
        zoneBtn.innerHTML = `
          <div class="flex items-center justify-between gap-2">
            <span class="font-extrabold text-white text-base">${z.label}</span>
            <span class="text-xs font-mono px-2.5 py-1 rounded-lg ${isSelected ? 'bg-accent text-white' : 'bg-slate-800 text-slate-400'}">${isSelected ? 'Selecionado' : 'Toque aqui'}</span>
          </div>
          <div class="text-xs sm:text-sm text-slate-400 mt-1">${z.desc}</div>
        `;
      }
    });

    el('bank').innerHTML = SEMANTIC_ZONES.map((z) => {
      const used = !!solved[z.id];
      return `
        <button type="button" data-tag="${escapeHtml(z.tag)}" ${used ? 'disabled' : ''}
          class="touch-btn px-3 py-3 rounded-xl font-mono font-extrabold text-sm sm:text-base border-2 transition-all ${
            used
              ? 'bg-emerald-900/30 border-emerald-500/40 text-emerald-400 opacity-60 cursor-default'
              : 'bg-code hover:bg-accent/25 border-line-strong hover:border-accent text-code-ink'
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
      el('hint').innerHTML = `Área selecionada: <strong class="text-accent-light">${z.label}</strong>. Agora toque na tag correta abaixo:`;
      fb.classList.add('hidden');
      render();
      return;
    }

    if (target.dataset.tag) {
      const tag = target.textContent.trim();
      if (!selectedZone) {
        fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/15 border-amber-400 text-ink font-semibold';
        fb.textContent = '👆 Primeiro toque em uma das áreas do wireframe à esquerda!';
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
        fb.className = 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink font-semibold';
        fb.innerHTML = allDone
          ? '🏆 <strong>Parabéns!</strong> Você montou toda a estrutura semântica HTML5 com perfeição!'
          : `✅ <strong>Correto!</strong> ${escapeHtml(z.tag)} define: ${z.label}.`;
        fb.classList.remove('hidden');
        el('hint').textContent = allDone ? 'Todas as áreas foram concluídas!' : 'Toque na próxima área do site para continuar.';
        render();
      } else {
        fb.className = 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink font-semibold';
        fb.textContent = `❌ Ops! ${tag} não corresponde à área "${z.label}". Tente outra tag.`;
        fb.classList.remove('hidden');
      }
      return;
    }

    const action = target.dataset.action;
    if (action === 'reset') {
      solved = {};
      selectedZone = null;
      el('hint').textContent = 'Toque em uma área do site à esquerda para começar.';
      fb.classList.add('hidden');
      render();
    } else if (action === 'answer') {
      SEMANTIC_ZONES.forEach((z) => {
        solved[z.id] = true;
      });
      selectedZone = null;
      render();
      fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold';
      fb.textContent = 'Gabarito exibido (Modo Professor). Todas as 6 áreas semânticas reveladas.';
      fb.classList.remove('hidden');
    }
  });

  render();
}
