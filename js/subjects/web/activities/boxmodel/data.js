export const BM_CHALLENGES = [
  {
    id: 'bm1',
    name: 'Cartão Ionic Clássico',
    target: { padding: '24px', margin: '12px', borderWidth: '2px', borderRadius: '16px', bg: '#3880ff', color: '#ffffff' },
  },
  {
    id: 'bm2',
    name: 'Badge Compacto Esmeralda',
    target: { padding: '12px', margin: '24px', borderWidth: '4px', borderRadius: '32px', bg: '#10b981', color: '#0f172a' },
  },
  {
    id: 'bm3',
    name: 'Alerta Reto em Destaque',
    target: { padding: '36px', margin: '0px', borderWidth: '8px', borderRadius: '0px', bg: '#f59e0b', color: '#0f172a' },
  },
  {
    id: 'bm4',
    name: 'Card Dark Moderno',
    target: { padding: '24px', margin: '24px', borderWidth: '4px', borderRadius: '16px', bg: '#1e293b', color: '#fef08a' },
  },
  {
    id: 'free',
    name: 'Modo Livre (Laboratório)',
    target: null,
  },
];

export const BM_OPTIONS = {
  padding: ['0px', '12px', '24px', '36px'],
  margin: ['0px', '12px', '24px', '36px'],
  borderWidth: ['0px', '2px', '4px', '8px'],
  borderRadius: ['0px', '8px', '16px', '32px'],
  bg: [
    { val: '#3880ff', label: 'Azul Ionic' },
    { val: '#10b981', label: 'Esmeralda' },
    { val: '#1e293b', label: 'Slate' },
    { val: '#f59e0b', label: 'Âmbar' },
    { val: '#8b5cf6', label: 'Roxo' },
  ],
  color: [
    { val: '#ffffff', label: 'Branco' },
    { val: '#0f172a', label: 'Escuro' },
    { val: '#fef08a', label: 'Amarelo' },
  ],
};

export const BM_DEFAULT_USER = {
  padding: '12px',
  margin: '0px',
  borderWidth: '2px',
  borderRadius: '8px',
  bg: '#1e293b',
  color: '#ffffff',
};
