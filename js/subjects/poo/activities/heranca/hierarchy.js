import { mountPythonSlotBuilder } from '../../utils.js';
import { HERANCA_BUILDER_CHALLENGES } from './data.js';

export const POO_HERANCA_BUILDER_BUCKET = 'poo.heranca.builder';

export function mountHerancaHierarchy(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_HERANCA_BUILDER_BUCKET,
    challenges: HERANCA_BUILDER_CHALLENGES,
    badgeColorClass: 'text-status-warn-ink',
    stepActiveClass: 'bg-status-warn text-slate-950 border-status-warn',
    chipsTitle: 'Blocos de herança e super()',
    sideTitle: 'Árvore de herança e terminal Python',
  });
}
