import { escapeHtml } from '../../../../core/utils.js';
import { IONIC_BUILDER_CHALLENGES } from './data.js';

export const IONIC_BUILDER_BUCKET = 'ionic.builder';

export function mountIonicBuilder(container, ctx) {
  let currentIdx = 0;
  let userSlots = [];
  let activeSlot = 0;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-2"></div>
        <button type="button" data-action="answer"
          class="touch-btn px-4 py-2 rounded-xl bg-surface-2 hover:opacity-90 border border-amber-500/40 text-amber-500 font-bold text-sm flex items-center gap-2"
          title="Modo Professor: preencher resposta correta">
          Gabarito (Professor)
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7 xl:col-span-8 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4">
            <div class="flex items-center gap-2 text-accent-light font-bold text-sm uppercase tracking-wider mb-1">
              <span data-role="badge"></span>
            </div>
            <h3 data-role="title" class="text-xl font-extrabold text-ink mb-1"></h3>
            <p data-role="desc" class="text-ink-2 text-sm sm:text-base"></p>
          </div>

          <div class="bg-code border-2 border-line-subtle rounded-2xl overflow-hidden shadow-inner">
            <div class="bg-surface-2 px-4 py-2.5 border-b border-line-subtle flex items-center justify-between">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500"></span>
                <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
                <span class="ml-2 font-mono text-xs sm:text-sm text-ink-2 font-semibold">home.page.html</span>
              </div>
              <span class="text-xs text-ink-muted font-medium">Toque em uma lacuna e depois na tag</span>
            </div>
            <div data-role="code-area" class="p-4 sm:p-5 font-mono text-sm sm:text-base leading-loose text-slate-200 overflow-x-auto"></div>
          </div>

          <div class="bg-surface-2/60 border border-line-subtle rounded-2xl p-4">
            <div class="text-sm font-bold text-ink-2 mb-3 flex items-center justify-between">
              <span>🧩 Banco de Tags Ionic (toque para encaixar):</span>
              <span class="text-xs text-ink-muted">Toque na lacuna preenchida para remover</span>
            </div>
            <div data-role="chips" class="flex flex-wrap gap-2.5"></div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button type="button" data-action="check"
              class="touch-btn flex-1 sm:flex-none px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/25">
              ✓ Verificar Código
            </button>
            <button type="button" data-action="clear"
              class="touch-btn px-5 py-3.5 rounded-2xl bg-surface-2 hover:opacity-90 border border-line-strong text-ink font-bold text-base">
              ↺ Limpar
            </button>
            <button type="button" data-action="hint"
              class="touch-btn px-5 py-3.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-500 font-bold text-base">
              Dica
            </button>
            <button type="button" data-action="next"
              class="hidden touch-btn px-6 py-3.5 rounded-2xl bg-accent hover:bg-accent-dark text-white font-extrabold text-base shadow-lg shadow-accent/30">
              Próximo Desafio →
            </button>
          </div>

          <div data-role="hint-box" class="hidden bg-amber-500/15 border border-amber-500/40 rounded-2xl p-4 text-ink text-sm sm:text-base"></div>
          <div data-role="feedback" class="hidden rounded-2xl p-4 border-2 text-sm sm:text-base"></div>
        </div>

        <div class="lg:col-span-5 xl:col-span-4 flex flex-col items-center">
          <div class="text-sm font-bold text-ink-2 mb-3 flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Prévia Mobile em Tempo Real (Ionic)
          </div>
          <div class="phone-frame">
            <div class="phone-notch"></div>
            <div data-role="preview" class="phone-screen"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);
  const btnNext = container.querySelector('[data-action="next"]');

  function load(idx) {
    currentIdx = idx;
    const ch = IONIC_BUILDER_CHALLENGES[idx];
    userSlots = new Array(ch.answers.length).fill(null);
    activeSlot = 0;

    el('badge').textContent = `Desafio ${idx + 1} de ${IONIC_BUILDER_CHALLENGES.length}`;
    el('title').textContent = ch.title;
    el('desc').textContent = ch.desc;
    el('hint-box').classList.add('hidden');
    el('hint-box').textContent = `💡 Dica: ${ch.hint}`;
    el('feedback').classList.add('hidden');
    btnNext.classList.add('hidden');

    renderSteps();
    renderCode();
    renderChips();
    renderPreview();
  }

  function renderSteps() {
    el('steps').innerHTML = IONIC_BUILDER_CHALLENGES.map((c, i) => {
      const done = ctx.state.isCompleted(IONIC_BUILDER_BUCKET, c.id);
      const active = i === currentIdx;
      let cls = 'touch-btn px-4 py-2 rounded-xl font-bold text-sm border-2 ';
      if (active) cls += 'bg-accent text-white border-accent-light';
      else if (done) cls += 'bg-emerald-500/20 text-emerald-500 border-emerald-500/50';
      else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
      return `<button type="button" data-step="${i}" class="${cls}">${done ? '✓ ' : ''}${i + 1}</button>`;
    }).join('');
  }

  function renderCode(validationStates = null) {
    const ch = IONIC_BUILDER_CHALLENGES[currentIdx];
    let html = '<pre class="whitespace-pre-wrap m-0 font-mono">';
    ch.template.forEach((part) => {
      if (part.type === 'text') {
        html += `<span class="text-slate-300">${escapeHtml(part.text)}</span>`;
      } else {
        const val = userSlots[part.index];
        let cls = 'code-slot';
        if (part.index === activeSlot) cls += ' active-slot';
        if (val) cls += ' filled';
        if (validationStates) cls += validationStates[part.index] ? ' correct' : ' wrong';
        const label = val ? escapeHtml(val) : `Lacuna ${part.index + 1}`;
        html += `<button type="button" data-slot="${part.index}" class="${cls}">${label}</button>`;
      }
    });
    html += '</pre>';
    el('code-area').innerHTML = html;
  }

  function renderChips() {
    const ch = IONIC_BUILDER_CHALLENGES[currentIdx];
    el('chips').innerHTML = ch.chips
      .map((tag, chipIdx) => {
        const used = userSlots.includes(tag);
        return `
          <button type="button" data-chip="${chipIdx}"
            class="touch-btn px-4 py-2.5 rounded-xl font-mono font-bold text-sm sm:text-base border-2 transition-all ${
              used
                ? 'bg-surface border-line-subtle text-ink-muted opacity-60'
                : 'bg-code hover:bg-accent/25 border-accent/60 text-code-ink shadow-sm'
            }">
            ${escapeHtml(tag)}
          </button>
        `;
      })
      .join('');
  }

  function renderPreview() {
    const ch = IONIC_BUILDER_CHALLENGES[currentIdx];
    el('preview').innerHTML = ch.renderPreview(userSlots);
  }

  // Delegação de eventos local (zero onclick global)
  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    if (target.dataset.step !== undefined) {
      load(Number(target.dataset.step));
      return;
    }

    if (target.dataset.slot !== undefined) {
      const slotIndex = Number(target.dataset.slot);
      if (userSlots[slotIndex] !== null) userSlots[slotIndex] = null;
      activeSlot = slotIndex;
      el('feedback').classList.add('hidden');
      renderCode();
      renderChips();
      renderPreview();
      return;
    }

    if (target.dataset.chip !== undefined) {
      const ch = IONIC_BUILDER_CHALLENGES[currentIdx];
      const tag = ch.chips[Number(target.dataset.chip)];
      if (userSlots[activeSlot] !== null) {
        const nextEmpty = userSlots.findIndex((v) => v === null);
        if (nextEmpty !== -1) activeSlot = nextEmpty;
      }
      userSlots[activeSlot] = tag;
      const nextEmpty = userSlots.findIndex((v) => v === null);
      if (nextEmpty !== -1) activeSlot = nextEmpty;
      el('feedback').classList.add('hidden');
      renderCode();
      renderChips();
      renderPreview();
      return;
    }

    const action = target.dataset.action;
    const ch = IONIC_BUILDER_CHALLENGES[currentIdx];
    const fb = el('feedback');

    if (action === 'clear') {
      userSlots = new Array(ch.answers.length).fill(null);
      activeSlot = 0;
      fb.classList.add('hidden');
      btnNext.classList.add('hidden');
      renderCode();
      renderChips();
      renderPreview();
    } else if (action === 'hint') {
      el('hint-box').classList.toggle('hidden');
    } else if (action === 'next') {
      if (currentIdx < IONIC_BUILDER_CHALLENGES.length - 1) load(currentIdx + 1);
    } else if (action === 'answer') {
      userSlots = [...ch.answers];
      renderCode(ch.answers.map(() => true));
      renderChips();
      renderPreview();
      fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold';
      fb.innerHTML = `<strong>Gabarito (Modo Professor):</strong> ${escapeHtml(ch.explanation)}`;
      fb.classList.remove('hidden');
    } else if (action === 'check') {
      if (userSlots.some((v) => v === null)) {
        fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/15 border-amber-500/50 text-ink font-semibold';
        fb.textContent = '⚠️ Preencha todas as lacunas antes de verificar o código!';
        fb.classList.remove('hidden');
        return;
      }

      const results = ch.answers.map((ans, i) => userSlots[i] === ans);
      const allCorrect = results.every(Boolean);
      renderCode(results);

      if (allCorrect) {
        ctx.state.markCompleted(IONIC_BUILDER_BUCKET, ch.id);
        ctx.notifyProgress();
        renderSteps();
        fb.className = 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink font-semibold';
        fb.innerHTML = `🎉 <strong>Código 100% correto!</strong> ${escapeHtml(ch.explanation)}`;
        fb.classList.remove('hidden');
        if (currentIdx < IONIC_BUILDER_CHALLENGES.length - 1) btnNext.classList.remove('hidden');
      } else {
        const wrongCount = results.filter((r) => !r).length;
        fb.className = 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink font-semibold';
        fb.textContent = `❌ Quase lá! Há ${wrongCount} lacuna(s) marcada(s) em vermelho. Toque na lacuna para remover e tente outra tag.`;
        fb.classList.remove('hidden');
      }
    }
  });

  load(0);
}
