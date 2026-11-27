import { mountPythonSlotBuilder } from '../../utils.js';
import { CLASSES_BUILDER_CHALLENGES } from './data.js';

export const POO_CLASSES_BUILDER_BUCKET = 'poo.classes.builder';

export function mountClassesBuilder(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_CLASSES_BUILDER_BUCKET,
    challenges: CLASSES_BUILDER_CHALLENGES,
    badgeColorClass: 'text-accent-light',
    stepActiveClass: 'bg-accent text-white border-accent-light',
    chipsTitle: '🧩 Blocos de Sintaxe Python (toque para encaixar):',
    sideTitle: 'Inspetor de Objetos & Memória Python',
  });
}
