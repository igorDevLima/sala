import { appState } from './state.js';
import { getAllSubjects, getSubject } from './registry.js';
import { showToast } from './utils.js';

const ACCENT_STYLES = {
  accent: { bg: 'bg-accent/20', text: 'text-accent-light' },
  emerald: { bg: 'bg-emerald-500/20', text: 'text-emerald-500' },
  amber: { bg: 'bg-amber-500/20', text: 'text-amber-500' },
  purple: { bg: 'bg-purple-500/20', text: 'text-purple-500' },
  rose: { bg: 'bg-rose-500/20', text: 'text-rose-500' },
};

let activeCleanup = null;

/** Renderiza as abas de matérias no header */
export function renderSubjectNav() {
  const nav = document.getElementById('subject-nav');
  if (!nav) return;

  const subjects = getAllSubjects();
  nav.innerHTML = subjects
    .map((subj) => {
      const active = subj.id === appState.subjectId;
      const cls = active
        ? 'subject-tab touch-btn px-3 py-2.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 bg-accent text-white border-accent-light shadow-md shadow-accent/30'
        : 'subject-tab touch-btn px-3 py-2.5 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 border-2 bg-surface-2 text-ink-2 border-line-subtle hover:border-line-strong';

      return `
        <button type="button" data-subject-id="${subj.id}" class="${cls}">
          ${subj.icon || ''}
          <span>${subj.name}</span>
        </button>
      `;
    })
    .join('');

  nav.querySelectorAll('[data-subject-id]').forEach((btn) => {
    btn.addEventListener('click', () => selectSubject(btn.dataset.subjectId));
  });
}

/** Atualiza todos os badges de progresso da matéria atual */
export function updateProgressBadges() {
  const subject = getSubject(appState.subjectId);
  if (!subject || !subject.activities) return;

  subject.activities.forEach((act) => {
    const badge = document.getElementById(`prog-${act.id}`);
    if (!badge) return;
    const done = act.getCompletedCount(appState);
    const total = act.getTotal();
    badge.textContent = `${done}/${total}`;
  });
}

/** Seleciona uma matéria e renderiza sua tela (atividades ou "Em Desenvolvimento") */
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
    <section class="fade-in space-y-6">
      <div id="activity-cards-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"></div>
      <div id="activity-panel-host" class="bg-surface border border-line-subtle rounded-3xl p-4 sm:p-6 shadow-2xl"></div>
    </section>
  `;

  const firstActivityId = subject.activities[0].id;
  selectActivity(firstActivityId);
}

/** Renderiza os cards de seleção de atividade e monta a atividade escolhida */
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
    .map((act) => {
      const active = act.id === appState.activityId;
      const palette = ACCENT_STYLES[act.accent] || ACCENT_STYLES.accent;
      const done = act.getCompletedCount(appState);
      const total = act.getTotal();

      const cardCls = active
        ? 'activity-card touch-btn text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 bg-surface-2 border-accent shadow-lg shadow-accent/20'
        : 'activity-card touch-btn text-left p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 bg-surface border-line-subtle hover:border-line-strong';

      return `
        <button type="button" data-activity-id="${act.id}" class="${cardCls}">
          <div class="flex items-start justify-between gap-2">
            <div class="w-11 h-11 rounded-xl ${palette.bg} ${palette.text} flex items-center justify-center shrink-0">
              ${act.icon || ''}
            </div>
            <span id="prog-${act.id}" class="text-xs font-bold px-2.5 py-1 rounded-full bg-surface-2 border border-line-subtle text-ink-2">
              ${done}/${total}
            </span>
          </div>
          <div>
            <div class="text-xs font-bold uppercase tracking-wider ${palette.text} mb-0.5">${act.subtitle}</div>
            <div class="font-extrabold text-base text-ink leading-snug">${act.title}</div>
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
      <div class="max-w-2xl mx-auto mt-8 bg-surface border border-line-subtle rounded-3xl p-8 sm:p-12 text-center shadow-2xl">
        <div class="w-20 h-20 mx-auto mb-6 rounded-2xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-500">
          <svg class="w-11 h-11" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span class="inline-block px-4 py-1.5 rounded-full bg-amber-500/15 text-amber-500 font-bold text-sm mb-3">
          Em Desenvolvimento
        </span>
        <h2 class="text-3xl font-extrabold text-ink mb-3">${subject.name}</h2>
        <p class="text-ink-2 text-lg mb-8 leading-relaxed">
          ${subject.description || 'As atividades interativas desta matéria serão adicionadas em breve.'}
        </p>
        ${
          defaultSubject
            ? `<button id="btn-back-default" type="button" class="touch-btn px-8 py-4 rounded-2xl bg-accent hover:bg-accent-dark text-white font-extrabold text-lg shadow-lg shadow-accent/30 inline-flex items-center gap-3">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Voltar para ${defaultSubject.name}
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
