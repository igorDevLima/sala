import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { IONIC_BUILDER_CHALLENGES } from './data.js';

export const IONIC_BUILDER_BUCKET = 'ionic.builder';

export function mountIonicBuilder(container, ctx) {
  let currentIdx = 0;
  let userSlots = [];
  let activeSlot = 0;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div data-role="steps" class="flex flex-wrap items-center gap-1.5"></div>
        <button type="button" data-action="answer"
          class="touch-btn si-btn si-btn-teacher"
          title="Modo Professor: preencher resposta correta">
          ${UI_ICONS.teacher}
          <span>Gabarito</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7 xl:col-span-8 space-y-4">
          <div class="si-subpanel p-4 space-y-1">
            <div data-role="badge" class="text-xs font-semibold uppercase tracking-wider text-accent-light"></div>
            <h3 data-role="title" class="font-display text-lg sm:text-xl font-bold text-ink"></h3>
            <p data-role="desc" class="text-ink-2 text-sm leading-relaxed"></p>
          </div>

          <div class="si-code-shell">
            <div class="si-code-bar">
              <div class="flex items-center gap-2">
                ${UI_ICONS.fileCode}
                <span class="font-mono text-xs sm:text-sm text-slate-200 font-semibold">home.page.html</span>
              </div>
              <span class="text-xs text-slate-400">Toque na lacuna e escolha a tag correspondente</span>
            </div>
            <div data-role="code-area" class="p-4 sm:p-5 font-mono text-sm sm:text-[15px] leading-loose text-slate-200 overflow-x-auto"></div>
          </div>

          <div class="si-subpanel p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-semibold text-ink">Banco de tags Ionic</span>
              <span class="text-xs text-ink-muted">Toque em uma lacuna preenchida para remover</span>
            </div>
            <div data-role="chips" class="flex flex-wrap gap-2"></div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button type="button" data-action="check" class="touch-btn si-btn si-btn-success si-btn-lg flex-1 sm:flex-none">
              ${UI_ICONS.check}
              <span>Verificar código</span>
            </button>
            <button type="button" data-action="clear" class="touch-btn si-btn si-btn-secondary si-btn-lg">
              ${UI_ICONS.reset}
              <span>Limpar</span>
            </button>
            <button type="button" data-action="hint" class="touch-btn si-btn si-btn-hint si-btn-lg">
              ${UI_ICONS.hint}
              <span>Dica</span>
            </button>
            <button type="button" data-action="next" class="hidden touch-btn si-btn si-btn-primary si-btn-lg">
              <span>Próximo desafio</span>
              ${UI_ICONS.arrowRight}
            </button>
          </div>

          <div data-role="hint-box" class="hidden si-feedback si-feedback-warn"></div>
          <div data-role="feedback" class="hidden si-feedback"></div>
        </div>

        <div class="lg:col-span-5 xl:col-span-4 flex flex-col items-center">
          <div class="w-full max-w-[316px] flex items-center justify-between mb-2.5 px-1">
            <span class="text-xs font-semibold uppercase tracking-wider text-ink-muted">Prévia móvel (Ionic)</span>
            <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-status-success-ink">
              <span class="w-1.5 h-1.5 rounded-full bg-status-success"></span>
              Ao vivo
            </span>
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
    el('hint-box').innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-warn-ink mt-0.5">${UI_ICONS.hint}</span><div><strong>Dica:</strong> ${escapeHtml(ch.hint)}</div></div>`;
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
      let cls = 'touch-btn px-3.5 py-1.5 rounded-lg font-semibold text-sm tabular-nums border inline-flex items-center gap-1.5 ';
      if (active) cls += 'bg-accent text-white border-accent';
      else if (done) cls += 'si-badge-success';
      else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
      return `<button type="button" data-step="${i}" class="${cls}">${done ? UI_ICONS.check : ''}<span>${i + 1}</span></button>`;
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
            class="touch-btn px-3.5 py-2 rounded-lg font-mono font-semibold text-sm border transition-all ${
              used
                ? 'bg-surface border-line-subtle text-ink-muted opacity-55'
                : 'bg-code hover:border-accent-light border-line-strong text-code-ink'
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
      fb.className = 'si-feedback si-feedback-warn fade-in';
      fb.innerHTML = `<strong>Gabarito (Modo Professor):</strong> ${escapeHtml(ch.explanation)}`;
      fb.classList.remove('hidden');
    } else if (action === 'check') {
      if (userSlots.some((v) => v === null)) {
        fb.className = 'si-feedback si-feedback-warn fade-in';
        fb.innerHTML = `<div class="flex items-center gap-2.5"><span class="text-status-warn-ink">${UI_ICONS.warn}</span><span>Preencha todas as lacunas antes de verificar o código.</span></div>`;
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
        fb.className = 'si-feedback si-feedback-success fade-in';
        fb.innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-success-ink mt-0.5">${UI_ICONS.check}</span><div><strong>Código correto!</strong> ${escapeHtml(ch.explanation)}</div></div>`;
        fb.classList.remove('hidden');
        if (currentIdx < IONIC_BUILDER_CHALLENGES.length - 1) btnNext.classList.remove('hidden');
      } else {
        const wrongCount = results.filter((r) => !r).length;
        fb.className = 'si-feedback si-feedback-error fade-in';
        fb.innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-error-ink mt-0.5">${UI_ICONS.error}</span><div>Há <strong>${wrongCount}</strong> lacuna(s) incorreta(s) destacada(s) em vermelho. Toque nela para remover e tentar outra tag.</div></div>`;
        fb.classList.remove('hidden');
      }
    }
  });

  load(0);
}
