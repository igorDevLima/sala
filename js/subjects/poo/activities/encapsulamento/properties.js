import { mountPythonSlotBuilder } from '../../utils.js';
import { ENCAP_PROPERTY_CHALLENGES } from './data.js';

export const POO_ENCAP_PROP_BUCKET = 'poo.encap.properties';

export function mountEncapProperties(container, ctx) {
  mountPythonSlotBuilder(container, ctx, {
    bucket: POO_ENCAP_PROP_BUCKET,
    challenges: ENCAP_PROPERTY_CHALLENGES,
    badgeColorClass: 'text-status-success-ink',
    stepActiveClass: 'bg-status-success text-white border-status-success',
    chipsTitle: 'Decoradores e atributos Python',
    sideTitle: 'Cofre de encapsulamento e console',
  });
}
