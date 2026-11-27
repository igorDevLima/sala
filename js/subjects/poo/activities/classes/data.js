import { escapeHtml } from '../../../../core/utils.js';
import { highlightPython } from '../../utils.js';

function renderMemoryCard({ className, varName, attrs, extraClassAttrs = [], terminalLines = [], ready }) {
  const rows = Object.entries(attrs)
    .map(([k, v]) => {
      const missing = v === null;
      return `
        <div class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-code border ${
          missing ? 'border-amber-500/40' : 'border-line-subtle'
        } font-mono text-xs sm:text-sm">
          <span class="text-slate-300">${escapeHtml(k)}:</span>
          <span class="${missing ? 'text-amber-400 italic' : 'text-emerald-300 font-bold'}">${
        missing ? '???' : escapeHtml(v)
      }</span>
        </div>
      `;
    })
    .join('');

  const classAttrHtml = extraClassAttrs.length
    ? `
      <div class="bg-surface border border-purple-500/30 rounded-xl p-3 space-y-1.5">
        <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Atributos da Classe (${escapeHtml(className)})</div>
        ${extraClassAttrs
          .map(
            ([k, v]) => `
          <div class="flex items-center justify-between font-mono text-xs bg-code px-2.5 py-1 rounded-lg">
            <span class="text-slate-300">${escapeHtml(k)}</span>
            <span class="${v === null ? 'text-amber-400' : 'text-purple-300 font-bold'}">${
              v === null ? '???' : escapeHtml(v)
            }</span>
          </div>
        `
          )
          .join('')}
      </div>
    `
    : '';

  const termHtml = terminalLines.length
    ? `
      <div class="bg-code border border-line-subtle rounded-xl p-3 font-mono text-xs sm:text-sm space-y-1">
        <div class="text-slate-400 text-[11px] uppercase tracking-wider font-bold">Saída Terminal Python</div>
        ${terminalLines
          .map(
            (line) =>
              `<div class="${ready ? 'text-emerald-300' : 'text-slate-400'}">&gt;&gt;&gt; ${escapeHtml(line)}</div>`
          )
          .join('')}
      </div>
    `
    : '';

  return `
    ${classAttrHtml}
    <div class="bg-surface border-2 ${ready ? 'border-emerald-500/60' : 'border-accent/40'} rounded-2xl p-3.5 space-y-2.5 shadow-sm">
      <div class="flex items-center justify-between gap-2">
        <span class="font-mono font-extrabold text-sm text-accent-light">${escapeHtml(varName)}</span>
        <span class="text-xs font-mono px-2 py-0.5 rounded-full bg-accent/15 text-accent-light border border-accent/30">
          instância de ${escapeHtml(className)}
        </span>
      </div>
      <div class="text-[11px] font-bold uppercase tracking-wider text-ink-muted">self.__dict__ (estado na memória)</div>
      <div class="space-y-1.5">${rows}</div>
    </div>
    ${termHtml}
  `;
}

export const CLASSES_BUILDER_CHALLENGES = [
  {
    id: 'cls-1',
    title: 'Definindo sua Primeira Classe e __init__',
    desc: 'Complete a definição da classe Produto em Python com o método construtor e a atribuição do preço na instância.',
    filename: 'produto.py',
    hint: 'Em Python, classes começam com "class", o construtor se chama "__init__" e o primeiro parâmetro é "self".',
    template: [
      { type: 'slot', index: 0 },
      { type: 'text', text: ' Produto:\n    def ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '(' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ', nome, preco):\n        self.nome = nome\n        ' },
      { type: 'slot', index: 3 },
      { type: 'text', text: ' = preco\n\nitem = Produto("Teclado", 150.0)\nprint(item.nome, item.preco)' },
    ],
    answers: ['class', '__init__', 'self', 'self.preco'],
    chips: ['class', 'def', '__init__', 'self', 'this', 'self.preco', 'Produto.preco'],
    successMsg: 'Classe Produto definida e objeto item instanciado com sucesso!',
    renderVisual(slots, isSolved) {
      const okClass = slots[0] === 'class';
      const okInit = slots[1] === '__init__' && slots[2] === 'self';
      const okPreco = slots[3] === 'self.preco';
      return renderMemoryCard({
        className: okClass ? 'Produto' : slots[0] ? `${slots[0]}?` : '???',
        varName: 'item',
        attrs: {
          nome: okInit ? '"Teclado"' : null,
          preco: okInit && okPreco ? '150.0' : null,
        },
        terminalLines: [isSolved ? 'Teclado 150.0' : 'Aguardando execução válida...'],
        ready: isSolved,
      });
    },
  },
  {
    id: 'cls-2',
    title: 'Múltiplos Objetos Independentes',
    desc: 'Uma mesma classe pode gerar vários objetos independentes na memória. Instancie a1 e leia os atributos de cada aluno.',
    filename: 'alunos.py',
    hint: 'Para criar um objeto em Python, chame o nome da classe como função: Aluno("Lucas", 8.5).',
    template: [
      { type: 'text', text: 'class Aluno:\n    def __init__(self, nome, nota):\n        self.nome = nome\n        self.nota = nota\n\na1 = ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '("Lucas", 8.5)\na2 = Aluno("Marina", 9.8)\nprint(' },
      { type: 'slot', index: 1 },
      { type: 'text', text: ', ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ')' },
    ],
    answers: ['Aluno', 'a1.nome', 'a2.nota'],
    chips: ['Aluno', 'class', 'a1.nome', 'Aluno.nome', 'a2.nota', 'self.nota'],
    successMsg: 'Cada objeto (a1 e a2) guarda seu próprio estado independente na memória!',
    renderVisual(slots, isSolved) {
      const okA1 = slots[0] === 'Aluno';
      return `
        <div class="space-y-3">
          <div class="bg-surface border ${okA1 ? 'border-accent/50' : 'border-line-subtle'} rounded-xl p-3 space-y-1.5">
            <div class="flex justify-between text-xs font-mono">
              <span class="font-bold text-accent-light">a1</span>
              <span class="text-ink-muted">mem: 0x104A</span>
            </div>
            <div class="bg-code rounded-lg px-3 py-1.5 font-mono text-xs text-emerald-300">
              ${okA1 ? "{'nome': 'Lucas', 'nota': 8.5}" : 'Objeto a1 não instanciado'}
            </div>
          </div>
          <div class="bg-surface border border-emerald-500/40 rounded-xl p-3 space-y-1.5">
            <div class="flex justify-between text-xs font-mono">
              <span class="font-bold text-emerald-400">a2</span>
              <span class="text-ink-muted">mem: 0x108F</span>
            </div>
            <div class="bg-code rounded-lg px-3 py-1.5 font-mono text-xs text-emerald-300">
              {'nome': 'Marina', 'nota': 9.8}
            </div>
          </div>
          <div class="bg-code border border-line-subtle rounded-xl p-3 font-mono text-xs sm:text-sm">
            <div class="text-slate-400 text-[11px] uppercase font-bold mb-1">Saída Terminal Python</div>
            <div class="${isSolved ? 'text-emerald-300' : 'text-slate-400'}">
              &gt;&gt;&gt; ${isSolved ? 'Lucas 9.8' : `${slots[1] || '???'} ${slots[2] || '???'}`}
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'cls-3',
    title: 'Métodos que Alteram o Estado (self)',
    desc: 'Implemente o método depositar(self, valor) na ContaBancaria para somar o valor ao saldo do objeto e retorná-lo.',
    filename: 'conta.py',
    hint: 'Sem "self.", a variável seria apenas local! Use "self.saldo += valor" e chame "c1.depositar(50)" (sem passar self).',
    template: [
      { type: 'text', text: 'class ContaBancaria:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(' },
      { type: 'slot', index: 0 },
      { type: 'text', text: ', valor):\n        ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n        ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ' self.saldo\n\nc1 = ContaBancaria("Carla", 100)\nprint(c1.' },
      { type: 'slot', index: 3 },
      { type: 'text', text: ')' },
    ],
    answers: ['self', 'self.saldo += valor', 'return', 'depositar(50)'],
    chips: ['self', 'cls', 'self.saldo += valor', 'saldo += valor', 'return', 'print', 'depositar(50)', 'depositar(self, 50)'],
    successMsg: 'O Python injeta c1 automaticamente em self ao chamar c1.depositar(50)!',
    renderVisual(slots, isSolved) {
      return renderMemoryCard({
        className: 'ContaBancaria',
        varName: 'c1',
        attrs: {
          titular: '"Carla"',
          saldo: isSolved ? '150  (100 + 50)' : '100',
        },
        terminalLines: [
          isSolved ? '150' : 'Saldo inicial: 100 | Aguardando depositar(50)...',
        ],
        ready: isSolved,
      });
    },
  },
  {
    id: 'cls-4',
    title: 'Atributo de Classe & Método __str__',
    desc: 'Defina o atributo compartilhado "rodas = 4" na classe Carro, guarde o modelo na instância e implemente __str__ para exibição.',
    filename: 'carro.py',
    hint: 'Atributos de classe ficam fora do __init__. Já __str__ define o texto retornado por print(objeto).',
    template: [
      { type: 'text', text: 'class Carro:\n    ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '  # atributo de classe\n\n    def __init__(self, modelo):\n        ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n\n    def ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '(self):\n        return f"Carro({self.modelo}, {self.rodas} rodas)"\n\nc = Carro("Fusca")\nprint(c)' },
    ],
    answers: ['rodas = 4', 'self.modelo = modelo', '__str__'],
    chips: ['rodas = 4', 'self.rodas = 4', 'self.modelo = modelo', 'modelo = self.modelo', '__str__', '__init__', '__repr__'],
    successMsg: 'Excelente! Atributo de classe compartilhado e __str__ funcionando!',
    renderVisual(slots, isSolved) {
      return renderMemoryCard({
        className: 'Carro',
        varName: 'c',
        extraClassAttrs: [['rodas', slots[0] === 'rodas = 4' ? '4' : null]],
        attrs: {
          modelo: slots[1] === 'self.modelo = modelo' ? '"Fusca"' : null,
        },
        terminalLines: [
          isSolved ? 'Carro(Fusca, 4 rodas)' : '<__main__.Carro object at 0x...>',
        ],
        ready: isSolved,
      });
    },
  },
];

export const FACTORY_CLASSES = [
  {
    id: 'rpg',
    className: 'JogadorRPG',
    icon: '⚔️',
    badge: 'Jogo / Estado',
    codePreview: `class JogadorRPG:
    def __init__(self, nome, classe):
        self.nome = nome
        self.classe = classe
        self.hp = 100
        self.nivel = 1

    def receber_dano(self, dano):
        self.hp = max(0, self.hp - dano)

    def curar(self, qtd):
        self.hp = min(100, self.hp + qtd)

    def subir_nivel(self):
        self.nivel += 1`,
    fields: [
      { key: 'nome', label: 'nome', options: ['"Kael"', '"Lyra"', '"Thorin"'] },
      { key: 'classe', label: 'classe', options: ['"Guerreiro"', '"Maga"', '"Arqueiro"'] },
    ],
    createState(params) {
      return {
        nome: params.nome.replaceAll('"', ''),
        classe: params.classe.replaceAll('"', ''),
        hp: 100,
        nivel: 1,
      };
    },
    methods: [
      {
        id: 'dano',
        label: '.receber_dano(25)',
        cls: 'bg-rose-500/20 border-rose-500/40 text-rose-400',
        run(st, varName) {
          st.hp = Math.max(0, st.hp - 25);
          return `${varName}.receber_dano(25) -> hp agora é ${st.hp}`;
        },
      },
      {
        id: 'curar',
        label: '.curar(20)',
        cls: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400',
        run(st, varName) {
          st.hp = Math.min(100, st.hp + 20);
          return `${varName}.curar(20) -> hp agora é ${st.hp}`;
        },
      },
      {
        id: 'nivel',
        label: '.subir_nivel()',
        cls: 'bg-amber-500/20 border-amber-500/40 text-amber-400',
        run(st, varName) {
          st.nivel += 1;
          return `${varName}.subir_nivel() -> nivel agora é ${st.nivel}`;
        },
      },
    ],
  },
  {
    id: 'lampada',
    className: 'LampadaInteligente',
    icon: '💡',
    badge: 'IoT / Hardware',
    codePreview: `class LampadaInteligente:
    def __init__(self, comodo, cor="Branca"):
        self.comodo = comodo
        self.cor = cor
        self.ligada = False
        self.brilho = 50

    def ligar(self):
        self.ligada = True

    def aumentar_brilho(self):
        self.brilho = min(100, self.brilho + 20)`,
    fields: [
      { key: 'comodo', label: 'comodo', options: ['"Sala"', '"Quarto"', '"Escritório"'] },
      { key: 'cor', label: 'cor', options: ['"Branca"', '"Azul"', '"Âmbar"'] },
    ],
    createState(params) {
      return {
        comodo: params.comodo.replaceAll('"', ''),
        cor: params.cor.replaceAll('"', ''),
        ligada: false,
        brilho: 50,
      };
    },
    methods: [
      {
        id: 'ligar',
        label: '.ligar()',
        cls: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400',
        run(st, varName) {
          st.ligada = true;
          return `${varName}.ligar() -> ligada = True`;
        },
      },
      {
        id: 'desligar',
        label: '.desligar()',
        cls: 'bg-slate-500/20 border-slate-500/40 text-slate-300',
        run(st, varName) {
          st.ligada = false;
          return `${varName}.desligar() -> ligada = False`;
        },
      },
      {
        id: 'brilho',
        label: '.aumentar_brilho()',
        cls: 'bg-amber-500/20 border-amber-500/40 text-amber-400',
        run(st, varName) {
          st.brilho = Math.min(100, st.brilho + 20);
          return `${varName}.aumentar_brilho() -> brilho = ${st.brilho}%`;
        },
      },
    ],
  },
  {
    id: 'playlist',
    className: 'PlaylistMusica',
    icon: '🎵',
    badge: 'Coleções',
    codePreview: `class PlaylistMusica:
    def __init__(self, nome):
        self.nome = nome
        self.musicas = []
        self.tocando = False

    def adicionar(self, faixa):
        self.musicas.append(faixa)

    def tocar(self):
        if self.musicas:
            self.tocando = True`,
    fields: [
      { key: 'nome', label: 'nome', options: ['"Foco Python"', '"Rock Clássico"', '"Lo-Fi Study"'] },
    ],
    createState(params) {
      return {
        nome: params.nome.replaceAll('"', ''),
        musicas: [],
        tocando: false,
      };
    },
    methods: [
      {
        id: 'add',
        label: '.adicionar("Track")',
        cls: 'bg-accent/20 border-accent/40 text-accent-light',
        run(st, varName) {
          const faixa = `Faixa #${st.musicas.length + 1}`;
          st.musicas = [...st.musicas, faixa];
          return `${varName}.adicionar("${faixa}") -> ${st.musicas.length} música(s)`;
        },
      },
      {
        id: 'tocar',
        label: '.tocar()',
        cls: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400',
        run(st, varName) {
          if (st.musicas.length === 0) {
            return `${varName}.tocar() -> Playlist vazia! Adicione músicas antes.`;
          }
          st.tocando = true;
          return `${varName}.tocar() -> Tocando "${st.musicas[0]}"!`;
        },
      },
    ],
  },
];

export const FACTORY_MISSIONS = [
  {
    id: 'fac-1',
    title: 'Missão 1: Independência de Objetos',
    desc: 'Instancie pelo menos 2 objetos da classe JogadorRPG e altere o HP ou nível de apenas um deles (mostrando que não compartilham estado).',
    check(instances) {
      const rpgs = instances.filter((i) => i.classId === 'rpg');
      if (rpgs.length < 2) return false;
      const sigs = new Set(rpgs.map((i) => `${i.state.hp}-${i.state.nivel}`));
      return sigs.size >= 2;
    },
  },
  {
    id: 'fac-2',
    title: 'Missão 2: Lâmpada Ligada em Alta Intensidade',
    desc: 'Crie uma LampadaInteligente, chame .ligar() e aumente o brilho até 90% ou 100%.',
    check(instances) {
      return instances.some(
        (i) => i.classId === 'lampada' && i.state.ligada === true && i.state.brilho >= 90
      );
    },
  },
  {
    id: 'fac-3',
    title: 'Missão 3: Playlist Tocando',
    desc: 'Crie uma PlaylistMusica, adicione pelo menos 2 faixas com .adicionar(...) e inicie a reprodução com .tocar().',
    check(instances) {
      return instances.some(
        (i) => i.classId === 'playlist' && i.state.musicas.length >= 2 && i.state.tocando === true
      );
    },
  },
];

export function renderPythonSnippet(code) {
  return highlightPython(code);
}
