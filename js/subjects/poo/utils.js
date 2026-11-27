import { escapeHtml, UI_ICONS } from '../../core/utils.js';

const PY_KEYWORDS = new Set([
  'class', 'def', 'return', 'from', 'import', 'if', 'elif', 'else',
  'for', 'in', 'while', 'try', 'except', 'raise', 'pass', 'and',
  'or', 'not', 'is', 'as', 'with', 'lambda', 'yield', 'break', 'continue',
]);

const PY_BUILTINS = new Set([
  'True', 'False', 'None', 'int', 'str', 'float', 'bool', 'list',
  'dict', 'tuple', 'set', 'print', 'len', 'range', 'super',
  'isinstance', 'issubclass', 'property', 'staticmethod', 'classmethod',
  'ABC', 'abstractmethod', 'ValueError', 'TypeError', 'AttributeError',
  'NotImplementedError', 'ZeroDivisionError', 'object',
]);

const PY_SELF = new Set(['self', 'cls']);

const PY_TOKEN_REGEX =
  /(#[^\n]*|"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;

/**
 * Destaca sintaxe Python com segurança contra XSS (escapa cada trecho).
 */
export function highlightPython(code) {
  const src = String(code ?? '');
  let out = '';
  let lastIdx = 0;

  for (const match of src.matchAll(PY_TOKEN_REGEX)) {
    const idx = match.index ?? 0;
    if (idx > lastIdx) {
      out += escapeHtml(src.slice(lastIdx, idx));
    }

    const token = match[0];
    const safe = escapeHtml(token);

    if (token.startsWith('#')) {
      out += `<span class="text-slate-400 italic">${safe}</span>`;
    } else if (token.startsWith('"') || token.startsWith("'")) {
      out += `<span class="text-emerald-300">${safe}</span>`;
    } else if (token.startsWith('@')) {
      out += `<span class="text-amber-300 font-semibold">${safe}</span>`;
    } else if (/^\d/.test(token)) {
      out += `<span class="text-amber-300">${safe}</span>`;
    } else if (PY_KEYWORDS.has(token)) {
      out += `<span class="text-fuchsia-400 font-semibold">${safe}</span>`;
    } else if (PY_SELF.has(token)) {
      out += `<span class="text-rose-400 italic font-semibold">${safe}</span>`;
    } else if (PY_BUILTINS.has(token)) {
      out += `<span class="text-cyan-300 font-semibold">${safe}</span>`;
    } else {
      out += `<span class="text-slate-200">${safe}</span>`;
    }

    lastIdx = idx + token.length;
  }

  if (lastIdx < src.length) {
    out += escapeHtml(src.slice(lastIdx));
  }

  return out;
}

/**
 * Renderiza os botões de navegação de desafios (1, 2, ...).
 */
export function renderStepButtons(items, activeIdx, state, bucket, activeClasses = 'bg-accent text-white border-accent') {
  return items
    .map((item, i) => {
      const done = state.isCompleted(bucket, item.id);
      const active = i === activeIdx;
      let cls = 'touch-btn px-3.5 py-1.5 rounded-lg font-semibold text-sm tabular-nums border inline-flex items-center gap-1.5 ';
      if (active) cls += activeClasses;
      else if (done) cls += 'si-badge-success';
      else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
      return `<button type="button" data-step="${i}" class="${cls}">${done ? UI_ICONS.check : ''}<span>${i + 1}</span></button>`;
    })
    .join('');
}

/**
 * Renderiza um template de código Python com lacunas interativas (.code-slot).
 */
export function renderPythonTemplate(template, userSlots, activeSlot, validationStates = null) {
  let html = '<pre class="whitespace-pre-wrap m-0 font-mono leading-loose">';
  template.forEach((part) => {
    if (part.type === 'text') {
      html += highlightPython(part.text);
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
  return html;
}

/**
 * Monta uma atividade com abas de sub-modos e agrega suas funções de limpeza.
 */
export function mountTabbedActivity(container, ctx, { title, description, tabs }) {
  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-start sm:items-center justify-between gap-4 border-b border-line-subtle pb-4">
        <div class="space-y-0.5">
          <h2 class="font-display text-xl sm:text-2xl font-bold text-ink tracking-tight">${escapeHtml(title)}</h2>
          <p class="text-ink-muted text-sm">${escapeHtml(description)}</p>
        </div>
        <div class="si-segmented" role="tablist" aria-label="Modo da atividade">
          ${tabs
            .map(
              (tab, i) => `
            <button type="button" role="tab" data-mode="${tab.id}" aria-selected="${i === 0 ? 'true' : 'false'}" class="si-segmented-btn">
              ${tab.icon || ''}
              <span>${escapeHtml(tab.label)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${tabs
        .map(
          (tab, i) => `<div data-panel="${tab.id}" class="${i === 0 ? '' : 'hidden'}"></div>`
        )
        .join('')}
    </div>
  `;

  const cleanups = [];
  tabs.forEach((tab) => {
    const panel = container.querySelector(`[data-panel="${tab.id}"]`);
    const cleanup = tab.mount(panel, ctx);
    if (typeof cleanup === 'function') cleanups.push(cleanup);
  });

  function setMode(modeId) {
    tabs.forEach((tab) => {
      const active = tab.id === modeId;
      const panel = container.querySelector(`[data-panel="${tab.id}"]`);
      const btn = container.querySelector(`[data-mode="${tab.id}"]`);
      panel.classList.toggle('hidden', !active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  tabs.forEach((tab) => {
    container.querySelector(`[data-mode="${tab.id}"]`)?.addEventListener('click', () => setMode(tab.id));
  });

  setMode(tabs[0].id);

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

/**
 * Montador reutilizável de desafios Python com lacunas interativas + painel visual ao vivo.
 */
export function mountPythonSlotBuilder(container, ctx, config) {
  const {
    bucket,
    challenges,
    badgeColorClass = 'text-accent-light',
    stepActiveClass = 'bg-accent text-white border-accent',
    chipsTitle = 'Blocos de sintaxe Python',
    sideTitle = 'Visualização em tempo real',
  } = config;

  let currentIdx = 0;
  let userSlots = [];
  let activeSlot = 0;
  let isSolved = false;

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
        <div class="lg:col-span-7 space-y-4">
          <div class="si-subpanel p-4 space-y-1">
            <div class="text-xs font-semibold uppercase tracking-wider ${badgeColorClass}">
              <span data-role="badge"></span>
            </div>
            <h3 data-role="title" class="font-display text-lg sm:text-xl font-bold text-ink"></h3>
            <p data-role="desc" class="text-ink-2 text-sm leading-relaxed"></p>
          </div>

          <div class="si-code-shell">
            <div class="si-code-bar">
              <div class="flex items-center gap-2">
                ${UI_ICONS.fileCode}
                <span data-role="filename" class="font-mono text-xs sm:text-sm text-slate-200 font-semibold">main.py</span>
              </div>
              <span class="text-xs text-slate-400">Toque em uma lacuna e escolha o bloco</span>
            </div>
            <div data-role="code-area" class="p-4 sm:p-5 font-mono text-sm sm:text-[15px] text-slate-200 overflow-x-auto"></div>
          </div>

          <div class="si-subpanel p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-sm font-semibold text-ink">${escapeHtml(chipsTitle)}</span>
              <span class="text-xs text-ink-muted">Toque na lacuna preenchida para remover</span>
            </div>
            <div data-role="chips" class="flex flex-wrap gap-2"></div>
          </div>

          <div class="flex flex-wrap items-center gap-2.5">
            <button type="button" data-action="check" class="touch-btn si-btn si-btn-success si-btn-lg flex-1 sm:flex-none">
              ${UI_ICONS.play}
              <span>Executar e verificar</span>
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

        <div class="lg:col-span-5 space-y-2.5">
          <div class="flex items-center justify-between px-1">
            <span data-role="side-title" class="text-xs font-semibold uppercase tracking-wider text-ink-muted">${escapeHtml(sideTitle)}</span>
            <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-status-success-ink">
              <span class="w-1.5 h-1.5 rounded-full bg-status-success"></span>
              Ao vivo
            </span>
          </div>
          <div data-role="visual-panel" class="si-subpanel p-4 space-y-3.5"></div>
        </div>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);
  const btnNext = container.querySelector('[data-action="next"]');

  function load(idx) {
    currentIdx = idx;
    const ch = challenges[idx];
    userSlots = new Array(ch.answers.length).fill(null);
    activeSlot = 0;
    isSolved = false;

    el('badge').textContent = `Desafio ${idx + 1} de ${challenges.length}`;
    el('title').textContent = ch.title;
    el('desc').textContent = ch.desc;
    el('filename').textContent = ch.filename || 'main.py';
    el('hint-box').classList.add('hidden');
    el('hint-box').innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-warn-ink mt-0.5">${UI_ICONS.hint}</span><div><strong>Dica:</strong> ${escapeHtml(ch.hint)}</div></div>`;
    el('feedback').classList.add('hidden');
    btnNext.classList.add('hidden');

    renderAll();
  }

  function renderAll(validationStates = null) {
    const ch = challenges[currentIdx];
    el('steps').innerHTML = renderStepButtons(challenges, currentIdx, ctx.state, bucket, stepActiveClass);
    el('code-area').innerHTML = renderPythonTemplate(ch.template, userSlots, activeSlot, validationStates);

    el('chips').innerHTML = ch.chips
      .map((chip, chipIdx) => {
        const totalOfChip = ch.chips.filter((c) => c === chip).length;
        const usedCount = userSlots.filter((v) => v === chip).length;
        const used = usedCount >= totalOfChip;
        return `
          <button type="button" data-chip="${chipIdx}"
            class="touch-btn px-3.5 py-2 rounded-lg font-mono font-semibold text-sm border transition-all ${
              used
                ? 'bg-surface border-line-subtle text-ink-muted opacity-55'
                : 'bg-code hover:border-accent-light border-line-strong text-code-ink'
            }">
            ${escapeHtml(chip)}
          </button>
        `;
      })
      .join('');

    el('visual-panel').innerHTML = ch.renderVisual(userSlots, isSolved);
  }

  container.addEventListener('click', (e) => {
    const target = e.target.closest('button');
    if (!target || !container.contains(target)) return;

    const ch = challenges[currentIdx];

    if (target.dataset.step !== undefined) {
      load(Number(target.dataset.step));
      return;
    }

    if (target.dataset.slot !== undefined) {
      const slotIdx = Number(target.dataset.slot);
      if (userSlots[slotIdx] !== null) userSlots[slotIdx] = null;
      activeSlot = slotIdx;
      isSolved = false;
      el('feedback').classList.add('hidden');
      renderAll();
      return;
    }

    if (target.dataset.chip !== undefined) {
      const chip = ch.chips[Number(target.dataset.chip)];
      if (userSlots[activeSlot] !== null) {
        const nextEmpty = userSlots.findIndex((v) => v === null);
        if (nextEmpty !== -1) activeSlot = nextEmpty;
      }
      userSlots[activeSlot] = chip;
      const nextEmpty = userSlots.findIndex((v) => v === null);
      if (nextEmpty !== -1) activeSlot = nextEmpty;
      isSolved = false;
      el('feedback').classList.add('hidden');
      renderAll();
      return;
    }

    const action = target.dataset.action;
    const fb = el('feedback');

    if (action === 'clear') {
      userSlots.fill(null);
      activeSlot = 0;
      isSolved = false;
      fb.classList.add('hidden');
      btnNext.classList.add('hidden');
      renderAll();
    } else if (action === 'hint') {
      el('hint-box').classList.toggle('hidden');
    } else if (action === 'answer') {
      userSlots = [...ch.answers];
      isSolved = true;
      renderAll(ch.answers.map(() => true));
      fb.className = 'si-feedback si-feedback-warn fade-in';
      fb.innerHTML = '<strong>Gabarito preenchido (Modo Professor)</strong> para demonstração em sala.';
      fb.classList.remove('hidden');
    } else if (action === 'check') {
      if (userSlots.some((v) => v === null)) {
        fb.className = 'si-feedback si-feedback-warn fade-in';
        fb.innerHTML = `<div class="flex items-center gap-2.5"><span class="text-status-warn-ink">${UI_ICONS.warn}</span><span>Preencha todas as lacunas antes de executar o código Python.</span></div>`;
        fb.classList.remove('hidden');
        return;
      }

      const states = ch.answers.map((ans, i) => {
        if (Array.isArray(ans)) return ans.includes(userSlots[i]);
        return userSlots[i] === ans;
      });
      const allCorrect = states.every(Boolean);
      isSolved = allCorrect;
      renderAll(states);

      if (allCorrect) {
        ctx.state.markCompleted(bucket, ch.id);
        ctx.notifyProgress();
        renderAll(states);
        fb.className = 'si-feedback si-feedback-success fade-in';
        fb.innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-success-ink mt-0.5">${UI_ICONS.check}</span><span>${escapeHtml(ch.successMsg || 'Código Python executado com sucesso!')}</span></div>`;
        if (currentIdx < challenges.length - 1) btnNext.classList.remove('hidden');
      } else {
        fb.className = 'si-feedback si-feedback-error fade-in';
        fb.innerHTML = `<div class="flex items-start gap-2.5"><span class="text-status-error-ink mt-0.5">${UI_ICONS.error}</span><span>Há lacunas incorretas destacadas em vermelho. Toque nelas para corrigir.</span></div>`;
        btnNext.classList.add('hidden');
      }
      fb.classList.remove('hidden');
    } else if (action === 'next' && currentIdx < challenges.length - 1) {
      load(currentIdx + 1);
    }
  });

  load(0);
}
