import { UI_ICONS } from '../../../../core/utils.js';
import { mountTabbedActivity } from '../../utils.js';
import { CLASSES_BUILDER_CHALLENGES, FACTORY_MISSIONS } from './data.js';
import { mountClassesBuilder, POO_CLASSES_BUILDER_BUCKET } from './builder.js';
import { mountClassesFactory, POO_CLASSES_FACTORY_BUCKET } from './factory.js';

export default {
  id: 'poo-classes',
  subtitle: 'Atividade 1 • Fundamentos Python',
  title: 'Classes, __init__ & Objetos',
  accent: 'accent',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>`,

  getTotal() {
    return CLASSES_BUILDER_CHALLENGES.length + FACTORY_MISSIONS.length;
  },

  getCompletedCount(state) {
    return (
      state.getCompletedSet(POO_CLASSES_BUILDER_BUCKET).size +
      state.getCompletedSet(POO_CLASSES_FACTORY_BUCKET).size
    );
  },

  mount(container, ctx) {
    return mountTabbedActivity(container, ctx, {
      title: 'Classes, __init__ & Objetos em Python',
      description:
        'Construa moldes de classe com self e __init__ e instancie múltiplos objetos independentes na memória.',
      tabs: [
        {
          id: 'builder',
          label: 'Construtor de Classes',
          icon: UI_ICONS.fileCode,
          mount: mountClassesBuilder,
        },
        {
          id: 'factory',
          label: 'Fábrica de Objetos',
          icon: UI_ICONS.play,
          mount: mountClassesFactory,
        },
      ],
    });
  },
};
