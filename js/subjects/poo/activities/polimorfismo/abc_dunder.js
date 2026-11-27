import { mountPythonSlotBuilder } from '../../utils.js';
import { POLY_BUILDER_CHALLENGES } from './data.js';

export const POO_POLY_BUILDER_BUCKET = 'poo.poly.builder';

export function mountPolyAbcDunder(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_POLY_BUILDER_BUCKET,
    challenges: POLY_BUILDER_CHALLENGES,
    badgeColorClass: 'text-purple-500',
    stepActiveClass: 'bg-purple-600 text-white border-purple-400',
    chipsTitle: '🧩 Blocos de Polimorfismo & ABC (toque para encaixar):',
    sideTitle: 'Simulador de Execução & Despacho Dinâmico',
  });
}
