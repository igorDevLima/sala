/**
 * MODELO DE ATIVIDADE
 * Copie este arquivo para js/subjects/<materia>/activities/<nome>/index.js
 * e adicione o import no array `activities` de js/subjects/<materia>/subject.js.
 */

const BUCKET = 'minha-atividade';
const CHALLENGES = [
  { id: 'c1', question: 'Exemplo de pergunta', answer: 'Resposta esperada' },
];

export default {
  id: 'minha-atividade',
  subtitle: 'Atividade X • Categoria',
  title: 'Título da Nova Atividade',
  accent: 'accent', // Opções: 'accent' | 'emerald' | 'amber' | 'purple' | 'rose'
  icon: `<svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>`,

  getTotal() {
    return CHALLENGES.length;
  },

  getCompletedCount(state) {
    return state.getCompletedSet(BUCKET).size;
  },

  mount(container, ctx) {
    container.innerHTML = `
      <div class="space-y-4">
        <h2 class="text-2xl font-extrabold text-ink">Título da Nova Atividade</h2>
        <p class="text-ink-muted">Construa aqui a interface interativa usando os tokens de tema.</p>
        <button type="button" data-action="complete"
          class="touch-btn px-6 py-3 rounded-xl bg-accent text-white font-bold">
          Marcar desafio 1 como concluído
        </button>
      </div>
    `;

    container.querySelector('[data-action="complete"]')?.addEventListener('click', () => {
      ctx.state.markCompleted(BUCKET, 'c1');
      ctx.notifyProgress();
      ctx.showToast('Desafio concluído!', 'success');
    });

    // Retorne opcionalmente uma função de limpeza se registrar timers ou listeners em window/document
    return () => {};
  },
};
