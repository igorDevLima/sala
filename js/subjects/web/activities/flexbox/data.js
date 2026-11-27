export const FLEX_CHALLENGES = [
  {
    id: 'flex1',
    title: 'Centralização Total (Horizontal e Vertical)',
    target: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  },
  {
    id: 'flex2',
    title: 'Distribuir nas Extremidades (Topo)',
    target: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  },
  {
    id: 'flex3',
    title: 'Coluna Centralizada na Direita',
    target: { flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-end' },
  },
  {
    id: 'flex4',
    title: 'Ordem Invertida no Rodapé com Espaço Igual',
    target: { flexDirection: 'row-reverse', justifyContent: 'space-around', alignItems: 'flex-end' },
  },
  {
    id: 'flex5',
    title: 'Coluna Invertida e Esticada (Stretch)',
    target: { flexDirection: 'column-reverse', justifyContent: 'space-between', alignItems: 'stretch' },
  },
];

export const FLEX_OPTIONS = {
  flexDirection: ['row', 'row-reverse', 'column', 'column-reverse'],
  justifyContent: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'],
  alignItems: ['flex-start', 'center', 'flex-end', 'stretch'],
};
