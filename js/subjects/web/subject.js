import ionicActivity from './activities/ionic/index.js';
import htmlActivity from './activities/html/index.js';
import flexboxActivity from './activities/flexbox/index.js';
import boxmodelActivity from './activities/boxmodel/index.js';

export default {
  id: 'web',
  name: 'Aplicativos Web',
  hidden: false,
  icon: `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
  </svg>`,
  // Para adicionar uma nova atividade em Aplicativos Web, basta importá-la e incluir neste array:
  activities: [
    ionicActivity,
    htmlActivity,
    flexboxActivity,
    boxmodelActivity,
  ],
};
