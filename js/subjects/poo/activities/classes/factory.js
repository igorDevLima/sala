import { escapeHtml, UI_ICONS } from '../../../../core/utils.js';
import { highlightPython } from '../../utils.js';
import { FACTORY_CLASSES, FACTORY_MISSIONS } from './data.js';

export const POO_CLASSES_FACTORY_BUCKET = 'poo.classes.factory';

export function mountClassesFactory(container, ctx) {
  let selectedClassId = FACTORY_CLASSES[0].id;
  let paramSelections = {};
  let instances = [];
  let logs = ['>>> # Escolha uma classe, configure os argumentos e clique em Instanciar'];
  let objCounter = 1;

  function resetParamsForClass(cls) {
    paramSelections = {};
    cls.fields.forEach((f) => {
      paramSelections[f.key] = f.options[0];
    });
  }
  resetParamsForClass(FACTORY_CLASSES[0]);

  container.innerHTML = `
    <div class="space-y-5">
      <div class="si-subpanel p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-semibold uppercase tracking-wider text-accent-light">
            Missões da fábrica de objetos
          </div>
          <button type="button" data-action="reset-factory" class="touch-btn si-btn si-btn-secondary">
            ${UI_ICONS.reset}
            <span>Limpar memória</span>
          </button>
        </div>
        <div data-role="missions" class="grid grid-cols-1 md:grid-cols-3 gap-2.5"></div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-5 space-y-4">
          <div class="si-subpanel p-4 space-y-2.5">
            <div class="text-sm font-semibold text-ink">1. Selecione o molde (Classe Python)</div>
            <div data-role="class-tabs" class="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2"></div>
          </div>

          <div class="si-code-shell">
            <div class="si-code-bar">
              <div class="flex items-center gap-2">
                ${UI_ICONS.fileCode}
                <span class="font-mono text-xs text-slate-200 font-semibold">molde_classe.py</span>
              </div>
            </div>
            <pre data-role="class-code" class="p-4 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto"></pre>
          </div>

          <div class="si-subpanel p-4 space-y-3">
            <div class="text-sm font-semibold text-ink">2. Argumentos do <code class="font-mono text-accent-light">__init__</code></div>
            <div data-role="param-controls" class="space-y-3"></div>
            <div data-role="inst-preview" class="bg-code border border-line-subtle rounded-lg px-3 py-2 font-mono text-xs sm:text-sm"></div>
            <button type="button" data-action="instantiate" class="touch-btn si-btn si-btn-primary si-btn-lg w-full">
              ${UI_ICONS.play}
              <span>Instanciar objeto em memória</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <div class="flex items-center justify-between px-1">
            <div class="text-xs font-semibold uppercase tracking-wider text-ink-muted flex items-center gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-status-success"></span>
              Objetos na memória (<span data-role="obj-count" class="tabular-nums">0</span>/4)
            </div>
          </div>

          <div data-role="objects-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5"></div>

          <div class="si-code-shell">
            <div class="si-code-bar">
              <span class="font-mono text-xs text-slate-300 font-semibold">Console Python</span>
            </div>
            <div data-role="console-logs" class="p-3.5 font-mono text-xs sm:text-sm space-y-1 max-h-40 overflow-y-auto"></div>
          </div>
        </div>
      </div>
    </div>
  `;

  const el = (role) => container.querySelector(`[data-role="${role}"]`);

  function getActiveClass() {
    return FACTORY_CLASSES.find((c) => c.id === selectedClassId) || FACTORY_CLASSES[0];
  }

  function evaluateMissions() {
    let newlyCompleted = false;
    FACTORY_MISSIONS.forEach((m) => {
      if (!ctx.state.isCompleted(POO_CLASSES_FACTORY_BUCKET, m.id) && m.check(instances)) {
        ctx.state.markCompleted(POO_CLASSES_FACTORY_BUCKET, m.id);
        newlyCompleted = true;
        ctx.showToast(`${m.title} concluída!`, 'success');
      }
    });
    if (newlyCompleted) ctx.notifyProgress();
  }

  function render() {
    const cls = getActiveClass();
    evaluateMissions();

    el('missions').innerHTML = FACTORY_MISSIONS.map((m) => {
      const done = ctx.state.isCompleted(POO_CLASSES_FACTORY_BUCKET, m.id);
      return `
        <div class="p-3 rounded-xl border ${
          done ? 'bg-status-success/10 border-status-success/40' : 'bg-surface border-line-subtle'
        }">
          <div class="text-xs font-bold flex items-center gap-1.5 ${done ? 'text-status-success-ink' : 'text-ink'} mb-1">
            ${done ? UI_ICONS.check : '<span class="w-3.5 h-3.5 rounded border border-line-strong inline-block shrink-0"></span>'}
            <span>${escapeHtml(m.title)}</span>
          </div>
          <p class="text-xs text-ink-2 leading-relaxed">${escapeHtml(m.desc)}</p>
        </div>
      `;
    }).join('');

    el('class-tabs').innerHTML = FACTORY_CLASSES.map((c) => {
      const active = c.id === selectedClassId;
      return `
        <button type="button" data-select-class="${c.id}"
          class="touch-btn px-3.5 py-2 rounded-lg border text-left flex items-center justify-between gap-2 font-semibold text-sm ${
            active
              ? 'bg-accent text-white border-accent'
              : 'bg-surface border-line-subtle text-ink-2 hover:border-line-strong'
          }">
          <span class="font-mono">${escapeHtml(c.className)}</span>
          <span class="text-xs opacity-80">${escapeHtml(c.badge)}</span>
        </button>
      `;
    }).join('');

    el('class-code').innerHTML = highlightPython(cls.codePreview);

    el('param-controls').innerHTML = cls.fields
      .map(
        (field) => `
      <div class="space-y-1.5">
        <div class="text-xs font-mono font-semibold text-ink-2">${escapeHtml(field.label)}:</div>
        <div class="flex flex-wrap gap-1.5">
          ${field.options
            .map((opt) => {
              const selected = paramSelections[field.key] === opt;
              return `
                <button type="button" data-param-key="${field.key}" data-param-val="${escapeHtml(opt)}"
                  class="touch-btn px-3 py-1.5 rounded-lg font-mono text-xs sm:text-sm font-semibold border ${
                    selected
                      ? 'bg-accent text-white border-accent'
                      : 'bg-surface border-line-subtle text-ink-2 hover:border-line-strong'
                  }">
                  ${escapeHtml(opt)}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `
      )
      .join('');

    const argsPreview = cls.fields.map((f) => paramSelections[f.key]).join(', ');
    el('inst-preview').innerHTML = highlightPython(`obj_${objCounter} = ${cls.className}(${argsPreview})`);
    el('obj-count').textContent = String(instances.length);

    if (instances.length === 0) {
      el('objects-grid').innerHTML = `
        <div class="sm:col-span-2 bg-surface-2/40 border border-dashed border-line-strong rounded-xl p-8 text-center text-sm text-ink-muted">
          Nenhum objeto instanciado. Clique em <strong class="text-ink">Instanciar objeto em memória</strong> para criar a primeira instância.
        </div>
      `;
    } else {
      el('objects-grid').innerHTML = instances
        .map((inst) => {
          const def = FACTORY_CLASSES.find((c) => c.id === inst.classId);
          const dictEntries = Object.entries(inst.state)
            .map(
              ([k, v]) => `
            <div class="flex items-center justify-between gap-2 bg-code px-3 py-1.5 rounded-md font-mono text-xs">
              <span class="text-slate-400">self.${escapeHtml(k)}</span>
              <span class="text-emerald-300 font-semibold">${escapeHtml(JSON.stringify(v))}</span>
            </div>
          `
            )
            .join('');

          const methodBtns = def.methods
            .map(
              (m) => `
            <button type="button" data-call-inst="${inst.id}" data-call-method="${m.id}"
              class="touch-btn px-3 py-1.5 rounded-lg border font-mono font-semibold text-xs ${m.cls}">
              ${escapeHtml(m.label)}
            </button>
          `
            )
            .join('');

          return `
            <div class="bg-surface border border-line-strong rounded-xl p-4 space-y-3 fade-in" style="box-shadow: var(--shadow-sm);">
              <div class="flex items-center justify-between gap-2 border-b border-line-subtle pb-2">
                <div>
                  <div class="font-mono font-bold text-sm sm:text-base text-accent-light">${escapeHtml(inst.varName)}</div>
                  <div class="text-xs font-mono text-ink-muted">${escapeHtml(def.className)} • ${inst.memAddr}</div>
                </div>
                <button type="button" data-remove-inst="${inst.id}"
                  class="px-2.5 py-1 rounded-md bg-surface-2 text-ink-muted hover:text-status-error-ink text-xs font-mono font-semibold border border-line-subtle">
                  del
                </button>
              </div>
              <div class="space-y-1.5">${dictEntries}</div>
              <div class="pt-1 flex flex-wrap gap-1.5">${methodBtns}</div>
            </div>
          `;
        })
        .join('');
    }

    el('console-logs').innerHTML = logs
      .slice(-6)
      .map((line) => `<div class="text-emerald-300">${escapeHtml(line)}</div>`)
      .join('');
  }

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || !container.contains(btn)) return;

    if (btn.dataset.selectClass) {
      selectedClassId = btn.dataset.selectClass;
      resetParamsForClass(getActiveClass());
      render();
      return;
    }

    if (btn.dataset.paramKey) {
      paramSelections[btn.dataset.paramKey] = btn.dataset.paramVal;
      render();
      return;
    }

    if (btn.dataset.action === 'instantiate') {
      if (instances.length >= 4) {
        ctx.showToast('Limite de 4 objetos simultâneos atingido. Remova um com "del" para criar outro.', 'warn');
        return;
      }
      const cls = getActiveClass();
      const varName = `obj_${objCounter++}`;
      const argsStr = cls.fields.map((f) => paramSelections[f.key]).join(', ');
      const memAddr = `0x${(0x10a0 + instances.length * 44).toString(16).toUpperCase()}`;
      instances.push({
        id: varName,
        varName,
        classId: cls.id,
        memAddr,
        state: cls.createState(paramSelections),
      });
      logs.push(`>>> ${varName} = ${cls.className}(${argsStr})`);
      render();
      return;
    }

    if (btn.dataset.callInst && btn.dataset.callMethod) {
      const inst = instances.find((i) => i.id === btn.dataset.callInst);
      if (!inst) return;
      const cls = FACTORY_CLASSES.find((c) => c.id === inst.classId);
      const method = cls?.methods.find((m) => m.id === btn.dataset.callMethod);
      if (!method) return;
      const msg = method.run(inst.state, inst.varName);
      logs.push(`>>> ${msg}`);
      render();
      return;
    }

    if (btn.dataset.removeInst) {
      const targetId = btn.dataset.removeInst;
      instances = instances.filter((i) => i.id !== targetId);
      logs.push(`>>> del ${targetId}  # coletado da memória`);
      render();
      return;
    }

    if (btn.dataset.action === 'reset-factory') {
      instances = [];
      objCounter = 1;
      logs = ['>>> # Memória limpa. Instancie novos objetos Python!'];
      render();
    }
  });

  render();
}
