import { UI_ICONS } from '../../../../core/utils.js';
import { mountTabbedActivity } from '../../utils.js';
import { POLY_ARENA_SCENARIOS, POLY_BUILDER_CHALLENGES } from './data.js';
import { mountPolyArena, POO_POLY_ARENA_BUCKET } from './arena.js';
import { mountPolyAbcDunder, POO_POLY_BUILDER_BUCKET } from './abc_dunder.js';

export default {
  id: 'poo-polimorfismo',
  subtitle: 'Atividade 4 • Abstração & Flexibilidade',
  title: 'Polimorfismo, ABC & Dunder',
  accent: 'purple',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>`,

  getTotal() {
    return POLY_ARENA_SCENARIOS.length + POLY_BUILDER_CHALLENGES.length;
  },

  getCompletedCount(state) {
    return (
      state.getCompletedSet(POO_POLY_ARENA_BUCKET).size +
      state.getCompletedSet(POO_POLY_BUILDER_BUCKET).size
    );
  },

  mount(container, ctx) {
    return mountTabbedActivity(container, ctx, {
      title: 'Polimorfismo, Classes Abstratas (ABC) & Métodos Mágicos',
      description:
        'Execute loops polimórficos, explore Duck Typing, defina contratos com @abstractmethod e sobrecarregue operadores.',
      tabs: [
        {
          id: 'arena',
          label: 'Arena do Polimorfismo',
          icon: UI_ICONS.play,
          mount: mountPolyArena,
        },
        {
          id: 'abc',
          label: 'ABC, Duck Typing & __add__',
          icon: UI_ICONS.fileCode,
          mount: mountPolyAbcDunder,
        },
      ],
    });
  },
};
