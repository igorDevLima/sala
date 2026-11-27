import { mountPythonSlotBuilder } from '../../utils.js';
import { HERANCA_BUILDER_CHALLENGES } from './data.js';

export const POO_HERANCA_BUILDER_BUCKET = 'poo.heranca.builder';

export function mountHerancaHierarchy(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_HERANCA_BUILDER_BUCKET,
    challenges: HERANCA_BUILDER_CHALLENGES,
    badgeColorClass: 'text-amber-500',
    stepActiveClass: 'bg-amber-600 text-white border-amber-400',
    chipsTitle: '🧩 Blocos de Herança & super() (toque para encaixar):',
    sideTitle: 'Árvore de Herança & Terminal Python',
  });
}
