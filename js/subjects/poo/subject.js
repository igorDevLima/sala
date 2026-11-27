import classesActivity from './activities/classes/index.js';
import encapsulamentoActivity from './activities/encapsulamento/index.js';
import herancaActivity from './activities/heranca/index.js';
import polimorfismoActivity from './activities/polimorfismo/index.js';

export default {
  id: 'poo',
  name: 'Linguagem de Programação Orientada a Objetos',
  shortName: 'Programação Orientada a Objetos',
  hidden: false,
  icon: `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round"
      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>`,
  activities: [
    classesActivity,
    encapsulamentoActivity,
    herancaActivity,
    polimorfismoActivity,
  ],
};
