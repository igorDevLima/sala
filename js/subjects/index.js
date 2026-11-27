import webSubject from './web/subject.js';
import pooSubject from './poo/subject.js';

/**
 * Lista de matérias exibidas na navegação superior.
 * - Para exibir uma matéria "Em breve", basta alterar `hidden: false`.
 * - Para adicionar uma nova matéria completa, crie uma pasta em js/subjects/<id>/subject.js
 *   e importe-a neste array.
 */
export const SUBJECTS = [
  webSubject,
  pooSubject,
  {
    id: 'logica',
    name: 'Lógica de Programação',
    hidden: true, // Mude para false quando quiser exibir a aba
    description:
      'Em breve: fluxogramas interativos, variáveis, estruturas condicionais (if/else) e laços de repetição para praticar na lousa digital.',
    icon: `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`,
    activities: [],
  },
  {
    id: 'banco',
    name: 'Banco de Dados',
    hidden: true,
    description:
      'Em breve: modelagem Entidade-Relacionamento (DER) e construtor interativo de consultas SQL (SELECT, WHERE, JOIN).',
    icon: `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>`,
    activities: [],
  },
  {
    id: 'embarcados',
    name: 'Sistemas Embarcados',
    hidden: true,
    description:
      'Em breve: simulador de pinos digitais/analógicos, lógica de sensores e código Arduino/ESP32 interativo.',
    icon: `<svg class="w-5 h-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" /></svg>`,
    activities: [],
  },
];
