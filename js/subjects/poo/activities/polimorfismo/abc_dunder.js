import { mountPythonSlotBuilder } from '../../utils.js';
import { POLY_BUILDER_CHALLENGES } from './data.js';

export const POO_POLY_BUILDER_BUCKET = 'poo.poly.builder';

export function mountPolyAbcDunder(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_POLY_BUILDER_BUCKET,
    challenges: POLY_BUILDER_CHALLENGES,
    badgeColorClass: 'text-accent-light',
    stepActiveClass: 'bg-accent text-white border-accent',
    chipsTitle: 'Blocos de polimorfismo e ABC',
    sideTitle: 'Simulador de execução e despacho dinâmico',
  });
}
