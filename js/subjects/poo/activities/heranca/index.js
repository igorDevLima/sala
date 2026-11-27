import { UI_ICONS } from '../../../../core/utils.js';
import { mountTabbedActivity } from '../../utils.js';
import { HERANCA_BUILDER_CHALLENGES, HERANCA_INSPECTOR_QUIZ } from './data.js';
import { mountHerancaHierarchy, POO_HERANCA_BUILDER_BUCKET } from './hierarchy.js';
import { mountHerancaInspector, POO_HERANCA_INSPECTOR_BUCKET } from './inspector.js';

export default {
  id: 'poo-heranca',
  subtitle: 'Atividade 3 • Reutilização',
  title: 'Herança, super() & MRO',
  accent: 'amber',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
  </svg>`,

  getTotal() {
    return HERANCA_BUILDER_CHALLENGES.length + HERANCA_INSPECTOR_QUIZ.length;
  },

  getCompletedCount(state) {
    return (
      state.getCompletedSet(POO_HERANCA_BUILDER_BUCKET).size +
      state.getCompletedSet(POO_HERANCA_INSPECTOR_BUCKET).size
    );
  },

  mount(container, ctx) {
    return mountTabbedActivity(container, ctx, {
      title: 'Herança, super() & MRO em Python',
      description:
        'Crie hierarquias com super(), entenda isinstance/issubclass e visualize a ordem de resolução de métodos (MRO).',
      tabs: [
        {
          id: 'hierarchy',
          label: 'Montador de Herança',
          icon: UI_ICONS.fileCode,
          mount: mountHerancaHierarchy,
        },
        {
          id: 'inspector',
          label: 'Inspetor MRO & isinstance',
          icon: UI_ICONS.eye,
          mount: mountHerancaInspector,
        },
      ],
    });
  },
};
