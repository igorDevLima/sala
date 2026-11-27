import { escapeHtml } from '../../core/utils.js';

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
 * Renderiza os botões de navegação de desafios (1, ✓ 2, ...).
 */
export function renderStepButtons(items, activeIdx, state, bucket, activeClasses = 'bg-accent text-white border-accent-light') {
  return items
    .map((item, i) => {
      const done = state.isCompleted(bucket, item.id);
      const active = i === activeIdx;
      let cls = 'touch-btn px-4 py-2 rounded-xl font-bold text-sm border-2 ';
      if (active) cls += activeClasses;
      else if (done) cls += 'bg-emerald-500/20 text-emerald-500 border-emerald-500/50';
      else cls += 'bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';
      return `<button type="button" data-step="${i}" class="${cls}">${done ? '✓ ' : ''}${i + 1}</button>`;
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
export function mountTabbedActivity(container, ctx, { title, description, activeBtnClass, tabs }) {
  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-4 border-b border-line-subtle pb-4">
        <div>
          <h2 class="text-2xl font-extrabold text-ink">${escapeHtml(title)}</h2>
          <p class="text-ink-muted text-sm sm:text-base">${escapeHtml(description)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 bg-surface-2 p-1.5 rounded-2xl border border-line-subtle">
          ${tabs
            .map(
              (tab) => `
            <button type="button" data-mode="${tab.id}" class="touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base">
              ${tab.label}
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
      btn.className = active
        ? `touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base shadow ${activeBtnClass}`
        : 'touch-btn px-5 py-2.5 rounded-xl font-bold text-sm sm:text-base text-ink-2 hover:bg-surface';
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
    stepActiveClass = 'bg-accent text-white border-accent-light',
    chipsTitle = '🧩 Blocos Python (toque para encaixar):',
    sideTitle = 'Visualização em Tempo Real',
  } = config;

  let currentIdx = 0;
  let userSlots = [];
  let activeSlot = 0;
  let isSolved = false;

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
        <div class="lg:col-span-7 space-y-4">
          <div class="bg-surface-2/70 border border-line-subtle rounded-2xl p-4">
            <div class="flex items-center gap-2 ${badgeColorClass} font-bold text-sm uppercase tracking-wider mb-1">
              <span data-role="badge"></span>
            </div>
            <h3 data-role="title" class="text-xl font-extrabold text-ink mb-1"></h3>
            <p data-role="desc" class="text-ink-2 text-sm sm:text-base"></p>
          </div>

          <div class="bg-code border-2 border-line-subtle rounded-2xl overflow-hidden shadow-inner">
            <div class="bg-surface-2 px-4 py-2.5 border-b border-line-subtle flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-rose-500"></span>
                <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
                <span data-role="filename" class="ml-2 font-mono text-xs sm:text-sm text-ink-2 font-semibold">main.py</span>
              </div>
              <span class="text-xs text-ink-muted font-medium">Toque em uma lacuna e depois no bloco Python</span>
            </div>
            <div data-role="code-area" class="p-4 sm:p-5 font-mono text-sm sm:text-base text-slate-200 overflow-x-auto"></div>
          </div>

          <div class="bg-surface-2/60 border border-line-subtle rounded-2xl p-4">
            <div class="text-sm font-bold text-ink-2 mb-3 flex flex-wrap items-center justify-between gap-2">
              <span>${escapeHtml(chipsTitle)}</span>
              <span class="text-xs text-ink-muted">Toque na lacuna preenchida para remover</span>
            </div>
            <div data-role="chips" class="flex flex-wrap gap-2.5"></div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <button type="button" data-action="check"
              class="touch-btn flex-1 sm:flex-none px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-lg shadow-emerald-600/25">
              ✓ Executar &amp; Verificar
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

        <div class="lg:col-span-5 space-y-3">
          <div class="text-sm font-bold text-ink-2 flex items-center gap-2">
            <span class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span data-role="side-title">${escapeHtml(sideTitle)}</span>
          </div>
          <div data-role="visual-panel" class="bg-surface-2/60 border-2 border-line-subtle rounded-2xl p-4 space-y-4"></div>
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
    el('hint-box').textContent = `💡 Dica: ${ch.hint}`;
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
            class="touch-btn px-4 py-2.5 rounded-xl font-mono font-bold text-sm sm:text-base border-2 transition-all ${
              used
                ? 'bg-surface border-line-subtle text-ink-muted opacity-60'
                : 'bg-code hover:bg-accent/25 border-accent/60 text-code-ink shadow-sm'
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
      fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold';
      fb.textContent = '📖 Gabarito preenchido pelo professor para demonstração em sala.';
      fb.classList.remove('hidden');
    } else if (action === 'check') {
      if (userSlots.some((v) => v === null)) {
        fb.className = 'rounded-2xl p-4 border-2 bg-amber-500/20 border-amber-400 text-ink font-semibold';
        fb.textContent = '⚠️ Preencha todas as lacunas antes de executar o código Python!';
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
        fb.className = 'rounded-2xl p-4 border-2 bg-emerald-500/20 border-emerald-400 text-ink font-semibold';
        fb.textContent = `🎉 ${ch.successMsg || 'Perfeito! Código Python executado com sucesso!'}`;
        if (currentIdx < challenges.length - 1) btnNext.classList.remove('hidden');
      } else {
        fb.className = 'rounded-2xl p-4 border-2 bg-rose-500/20 border-rose-400 text-ink font-semibold';
        fb.textContent = '❌ Há lacunas incorretas (destacadas em vermelho). Toque nelas para corrigir.';
        btnNext.classList.add('hidden');
      }
      fb.classList.remove('hidden');
    } else if (action === 'next' && currentIdx < challenges.length - 1) {
      load(currentIdx + 1);
    }
  });

  load(0);
}
