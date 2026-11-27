import { appState } from './state.js';
import { getAllSubjects, getSubject } from './registry.js';
import { showToast, escapeHtml, UI_ICONS } from './utils.js';

let activeCleanup = null;

/** Renderiza as abas de disciplinas no cabeçalho */
export function renderSubjectNav() {
  const nav = document.getElementById('subject-nav');
  if (!nav) return;

  const subjects = getAllSubjects();
  nav.innerHTML = subjects
    .map((subj) => {
      const active = subj.id === appState.subjectId;
      const label = subj.shortName || subj.name;
      const cls = active
        ? 'subject-tab touch-btn px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 bg-surface text-ink border border-line-subtle whitespace-nowrap'
        : 'subject-tab touch-btn px-3.5 py-2 rounded-lg font-medium text-xs sm:text-sm flex items-center justify-center gap-2 text-ink-muted hover:text-ink border border-transparent whitespace-nowrap';

      return `
        <button
          type="button"
          data-subject-id="${subj.id}"
          aria-current="${active ? 'page' : 'false'}"
          title="${escapeHtml(subj.name)}"
          class="${cls}"
          ${active ? 'style="box-shadow: var(--shadow-sm);"' : ''}
        >
          <span class="${active ? 'text-accent-light' : 'opacity-75'}">${subj.icon || ''}</span>
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    })
    .join('');

  nav.querySelectorAll('[data-subject-id]').forEach((btn) => {
    btn.addEventListener('click', () => selectSubject(btn.dataset.subjectId));
  });
}

/** Atualiza todos os badges e barras de progresso da disciplina atual */
export function updateProgressBadges() {
  const subject = getSubject(appState.subjectId);
  if (!subject || !subject.activities) return;

  let totalDone = 0;
  let totalAll = 0;

  subject.activities.forEach((act) => {
    const done = act.getCompletedCount(appState);
    const total = act.getTotal();
    totalDone += done;
    totalAll += total;

    const badge = document.getElementById(`prog-${act.id}`);
    if (badge) {
      badge.textContent = `${done}/${total}`;
      badge.className =
        done >= total && total > 0
          ? 'text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md si-badge-success'
          : 'text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-md bg-surface-2 border border-line-subtle text-ink-muted';
    }

    const bar = document.getElementById(`prog-bar-${act.id}`);
    if (bar) {
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      bar.style.width = `${pct}%`;
    }
  });

  const subjectProg = document.getElementById('subject-progress-pill');
  if (subjectProg) {
    subjectProg.textContent = `${totalDone} de ${totalAll} concluídos`;
  }
}

/** Seleciona uma disciplina e renderiza seu espaço de trabalho */
export function selectSubject(subjectId) {
  const subject = getSubject(subjectId) || getAllSubjects()[0];
  if (!subject) return;

  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  appState.subjectId = subject.id;
  renderSubjectNav();

  const main = document.getElementById('app-main');
  if (!main) return;

  const hasActivities = Array.isArray(subject.activities) && subject.activities.length > 0;

  if (!hasActivities) {
    renderComingSoon(main, subject);
    return;
  }

  main.innerHTML = `
    <section class="fade-in space-y-4">
      <!-- Barra de contexto da disciplina -->
      <div class="flex flex-wrap items-center justify-between gap-2 px-1">
        <div class="flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
          <span class="font-semibold text-ink-2">${escapeHtml(subject.name)}</span>
          <span aria-hidden="true">/</span>
          <span>${subject.activities.length} módulos práticos</span>
        </div>
        <div id="subject-progress-pill" class="text-xs font-semibold tabular-nums px-2.5 py-1 rounded-md bg-surface border border-line-subtle text-ink-2">
          0 concluídos
        </div>
      </div>

      <!-- Seletor horizontal compacto de módulos -->
      <div id="activity-cards-grid" role="tablist" aria-label="Atividades da disciplina" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"></div>

      <!-- Palco principal da atividade -->
      <div id="activity-panel-host" class="si-panel p-4 sm:p-6"></div>
    </section>
  `;

  const firstActivityId = subject.activities[0].id;
  selectActivity(firstActivityId);
}

/** Renderiza os seletores de atividade e monta a atividade escolhida */
export function selectActivity(activityId) {
  const subject = getSubject(appState.subjectId);
  if (!subject || !subject.activities?.length) return;

  const activity = subject.activities.find((a) => a.id === activityId) || subject.activities[0];
  appState.activityId = activity.id;

  renderActivityCards(subject);

  if (typeof activeCleanup === 'function') {
    activeCleanup();
    activeCleanup = null;
  }

  const host = document.getElementById('activity-panel-host');
  if (!host) return;
  host.innerHTML = '';

  const ctx = {
    state: appState,
    notifyProgress: updateProgressBadges,
    showToast,
  };

  const cleanup = activity.mount(host, ctx);
  if (typeof cleanup === 'function') {
    activeCleanup = cleanup;
  }

  updateProgressBadges();
}

function renderActivityCards(subject) {
  const grid = document.getElementById('activity-cards-grid');
  if (!grid) return;

  grid.innerHTML = subject.activities
    .map((act, index) => {
      const active = act.id === appState.activityId;
      const done = act.getCompletedCount(appState);
      const total = act.getTotal();
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const isComplete = done >= total && total > 0;

      const cardCls = active
        ? 'activity-card touch-btn relative overflow-hidden text-left px-3.5 py-3 rounded-xl border border-accent bg-surface transition-all flex flex-col justify-between gap-2'
        : 'activity-card touch-btn relative overflow-hidden text-left px-3.5 py-3 rounded-xl border border-line-subtle bg-surface/60 hover:bg-surface hover:border-line-strong transition-all flex flex-col justify-between gap-2';

      const progCls = isComplete
        ? 'text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md si-badge-success'
        : 'text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-md bg-surface-2 border border-line-subtle text-ink-muted';

      return `
        <button
          type="button"
          role="tab"
          aria-selected="${active ? 'true' : 'false'}"
          data-activity-id="${act.id}"
          class="${cardCls}"
          ${active ? 'style="box-shadow: 0 0 0 1px rgb(var(--accent) / 0.35), var(--shadow-sm);"' : ''}
        >
          <div class="flex items-center justify-between gap-2 w-full">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                active ? 'bg-accent/15 text-accent-light' : 'bg-surface-2 text-ink-muted'
              }">
                ${act.icon || ''}
              </span>
              <span class="text-[11px] font-semibold uppercase tracking-wider truncate ${
                active ? 'text-accent-light' : 'text-ink-muted'
              }">
                Módulo ${index + 1}
              </span>
            </div>
            <span id="prog-${act.id}" class="${progCls}">
              ${done}/${total}
            </span>
          </div>

          <div class="font-display font-bold text-sm text-ink leading-snug line-clamp-1">
            ${escapeHtml(act.title)}
          </div>

          <div class="w-full h-1 rounded-full bg-surface-2 overflow-hidden">
            <div
              id="prog-bar-${act.id}"
              class="h-full rounded-full transition-all duration-300 ${
                isComplete ? 'bg-status-success' : 'bg-accent'
              }"
              style="width: ${pct}%"
            ></div>
          </div>
        </button>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-activity-id]').forEach((btn) => {
    btn.addEventListener('click', () => selectActivity(btn.dataset.activityId));
  });
}

function renderComingSoon(main, subject) {
  const defaultSubject = getAllSubjects().find((s) => s.activities?.length > 0);
  main.innerHTML = `
    <section class="fade-in">
      <div class="max-w-xl mx-auto mt-8 si-panel p-8 sm:p-10 text-center space-y-5">
        <div class="w-14 h-14 mx-auto rounded-xl bg-surface-2 border border-line-subtle flex items-center justify-center text-status-warn-ink">
          <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div class="space-y-2">
          <span class="inline-flex items-center px-3 py-1 rounded-md si-badge-warn font-semibold text-xs uppercase tracking-wider">
            Em desenvolvimento
          </span>
          <h2 class="font-display text-2xl font-bold text-ink">${escapeHtml(subject.name)}</h2>
          <p class="text-ink-2 text-sm sm:text-base leading-relaxed">
            ${escapeHtml(subject.description || 'As atividades interativas desta disciplina serão adicionadas em breve.')}
          </p>
        </div>
        ${
          defaultSubject
            ? `<button id="btn-back-default" type="button" class="touch-btn si-btn si-btn-primary si-btn-lg">
                ${UI_ICONS.arrowRight.replace('M13 7l5 5m0 0l-5 5m5-5H6', 'M11 17l-5-5m0 0l5-5m-5 5h12')}
                Voltar para ${escapeHtml(defaultSubject.shortName || defaultSubject.name)}
              </button>`
            : ''
        }
      </div>
    </section>
  `;

  if (defaultSubject) {
    document.getElementById('btn-back-default')?.addEventListener('click', () => {
      selectSubject(defaultSubject.id);
    });
  }
}
