import { UI_ICONS } from '../../../../core/utils.js';
import { mountTabbedActivity } from '../../utils.js';
import { ENCAP_PROPERTY_CHALLENGES, ENCAP_BUG_CHALLENGES } from './data.js';
import { mountEncapProperties, POO_ENCAP_PROP_BUCKET } from './properties.js';
import { mountEncapBugs, POO_ENCAP_BUGS_BUCKET } from './bugs.js';

export default {
  id: 'poo-encapsulamento',
  subtitle: 'Atividade 2 • Proteção de Dados',
  title: 'Encapsulamento & @property',
  accent: 'emerald',
  icon: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>`,

  getTotal() {
    return ENCAP_PROPERTY_CHALLENGES.length + ENCAP_BUG_CHALLENGES.length;
  },

  getCompletedCount(state) {
    return (
      state.getCompletedSet(POO_ENCAP_PROP_BUCKET).size +
      state.getCompletedSet(POO_ENCAP_BUGS_BUCKET).size
    );
  },

  mount(container, ctx) {
    return mountTabbedActivity(container, ctx, {
      title: 'Encapsulamento & @property em Python',
      description:
        'Proteja atributos internos com _ e __, valide atribuições com @setter e elimine erros comuns.',
      tabs: [
        {
          id: 'properties',
          label: '@property & Validação',
          icon: UI_ICONS.fileCode,
          mount: mountEncapProperties,
        },
        {
          id: 'bugs',
          label: 'Caça-Bugs Encapsulamento',
          icon: UI_ICONS.error,
          mount: mountEncapBugs,
        },
      ],
    });
  },
};
