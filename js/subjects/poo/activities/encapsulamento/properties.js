import { mountPythonSlotBuilder } from '../../utils.js';
import { ENCAP_PROPERTY_CHALLENGES } from './data.js';

export const POO_ENCAP_PROP_BUCKET = 'poo.encap.properties';

export function mountEncapProperties(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_ENCAP_PROP_BUCKET,
    challenges: ENCAP_PROPERTY_CHALLENGES,
    badgeColorClass: 'text-emerald-500',
    stepActiveClass: 'bg-emerald-600 text-white border-emerald-400',
    chipsTitle: '🧩 Decoradores & Atributos Python (toque para encaixar):',
    sideTitle: 'Cofre de Encapsulamento & Console',
  });
}
