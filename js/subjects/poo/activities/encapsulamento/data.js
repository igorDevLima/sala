import { escapeHtml } from '../../../../core/utils.js';

function renderAccessPanel({ attrList, tests, isSolved }) {
  const attrsHtml = attrList
    .map(
      (a) => `
    <div class="flex items-center justify-between gap-2 bg-code px-3 py-2 rounded-lg border border-line-subtle font-mono text-xs sm:text-sm">
      <div class="flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-accent-light shrink-0"></span>
        <span class="text-slate-200 font-semibold">${escapeHtml(a.name)}</span>
      </div>
      <span class="text-xs px-2 py-0.5 rounded-md font-sans font-semibold ${a.badgeCls}">${escapeHtml(a.level)}</span>
    </div>
  `
    )
    .join('');

  const testsHtml = tests
    .map(
      (t) => `
    <div class="bg-code border ${isSolved ? 'border-emerald-500/40' : 'border-line-subtle'} rounded-xl p-3 font-mono text-xs space-y-1">
      <div class="text-slate-300">&gt;&gt;&gt; ${escapeHtml(t.cmd)}</div>
      <div class="${isSolved ? t.outCls : 'text-slate-500'}">${
        isSolved ? escapeHtml(t.out) : 'Aguardando definição correta...'
      }</div>
    </div>
  `
    )
    .join('');

  return `
    <div class="bg-surface border border-line-subtle rounded-xl p-3.5 space-y-2">
      <div class="text-xs font-semibold uppercase tracking-wider text-status-success-ink">Visibilidade dos atributos</div>
      <div class="space-y-1.5">${attrsHtml}</div>
    </div>
    <div class="bg-surface border border-line-subtle rounded-xl p-3.5 space-y-2">
      <div class="text-xs font-semibold uppercase tracking-wider text-ink-2">Simulação de acesso e validação</div>
      <div class="space-y-2">${testsHtml}</div>
    </div>
  `;
}

export const ENCAP_PROPERTY_CHALLENGES = [
  {
    id: 'enc-1',
    title: 'Protegendo Atributo com @property (Getter)',
    desc: 'Guarde o saldo no atributo protegido _saldo e crie uma @property para permitir leitura segura sem expor a variável interna.',
    filename: 'conta_property.py',
    hint: 'Por convenção Python, use um sublinhado (_saldo) para atributo interno e o decorador @property no método leitor.',
    template: [
      { type: 'text', text: 'class Conta:\n    def __init__(self, saldo):\n        ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: ' = saldo\n\n    ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n    def saldo(self):\n        ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ' self._saldo\n\nc = Conta(500)\nprint(c.saldo)' },
    ],
    answers: ['self._saldo', '@property', 'return'],
    chips: ['self._saldo', 'self.saldo', '@property', '@saldo.setter', 'return', 'yield'],
    successMsg: '@property transformou o método saldo() em um atributo somente-leitura!',
    renderVisual(slots, isSolved) {
      return renderAccessPanel({
        attrList: [
          {
            icon: '🛡️',
            name: slots[0] || '_saldo',
            level: 'Protegido (convenção _)',
            badgeCls: 'bg-amber-500/20 text-amber-400',
          },
          {
            icon: '📖',
            name: 'c.saldo (@property)',
            level: 'Leitura controlada',
            badgeCls: 'bg-emerald-500/20 text-emerald-400',
          },
        ],
        tests: [
          { cmd: 'print(c.saldo)', out: '500', outCls: 'text-emerald-300 font-bold' },
          {
            cmd: 'c.saldo = 9999',
            out: "AttributeError: property 'saldo' of 'Conta' object has no setter",
            outCls: 'text-rose-400',
          },
        ],
        isSolved,
      });
    },
  },
  {
    id: 'enc-2',
    title: 'Validando Dados com @idade.setter',
    desc: 'Impeça que alguém atribua uma idade negativa ao objeto Pessoa utilizando o setter do Python e lançando ValueError.',
    filename: 'pessoa_setter.py',
    hint: 'O decorador do setter segue o nome da property: @idade.setter. Dentro dele, grave em self._idade (com _!).',
    template: [
      { type: 'text', text: 'class Pessoa:\n    def __init__(self, idade):\n        self.idade = idade\n\n    @property\n    def idade(self):\n        return self._idade\n\n    ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    def idade(self, valor):\n        if valor < 0:\n            ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: ' ValueError("Idade inválida!")\n        ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ' = valor' },
    ],
    answers: ['@idade.setter', 'raise', 'self._idade'],
    chips: ['@idade.setter', '@setter', 'raise', 'return', 'self._idade', 'self.idade'],
    successMsg: 'Perfeito! Agora p.idade = -5 é bloqueado automaticamente pela regra de validação.',
    renderVisual(slots, isSolved) {
      return renderAccessPanel({
        attrList: [
          {
            icon: '🔒',
            name: 'idade (property + setter)',
            level: 'Validado (>= 0)',
            badgeCls: 'bg-emerald-500/20 text-emerald-400',
          },
        ],
        tests: [
          { cmd: 'p = Pessoa(20); p.idade', out: '20', outCls: 'text-emerald-300 font-bold' },
          {
            cmd: 'p.idade = -5',
            out: 'ValueError: Idade inválida!',
            outCls: 'text-rose-400 font-bold',
          },
        ],
        isSolved,
      });
    },
  },
  {
    id: 'enc-3',
    title: 'Atributo Privado (__pin) & Name Mangling',
    desc: 'Use duplo sublinhado (__pin) para impedir acesso direto fora da classe Cofre e valide a senha pelo método abrir().',
    filename: 'cofre.py',
    hint: 'Dois sublinhados (__pin) ativam o name mangling em Python (_Cofre__pin). Acesse self.__pin apenas dentro da classe.',
    template: [
      { type: 'text', text: 'class Cofre:\n    def __init__(self, pin):\n        ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: ' = pin\n\n    def abrir(self, tentativa):\n        return tentativa == ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n\nc = Cofre("4321")\nprint(c.' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '("4321"))' },
    ],
    answers: ['self.__pin', 'self.__pin', 'abrir'],
    chips: ['self.__pin', 'self.__pin', 'self._pin', 'abrir', '__pin'],
    successMsg: 'Cofre protegido! Tentar acessar c.__pin fora da classe dispara AttributeError.',
    renderVisual(slots, isSolved) {
      return renderAccessPanel({
        attrList: [
          {
            icon: '🔐',
            name: '__pin -> _Cofre__pin',
            level: 'Privado (Name Mangling)',
            badgeCls: 'bg-rose-500/20 text-rose-400',
          },
        ],
        tests: [
          { cmd: 'print(c.__pin)', out: "AttributeError: 'Cofre' object has no attribute '__pin'", outCls: 'text-rose-400' },
          { cmd: 'print(c.abrir("4321"))', out: 'True', outCls: 'text-emerald-300 font-bold' },
        ],
        isSolved,
      });
    },
  },
  {
    id: 'enc-4',
    title: 'Propriedade Calculada (Somente Leitura)',
    desc: 'Crie uma propriedade calculada "area" na classe Retangulo para que ret.area retorne largura * altura dinamicamente.',
    filename: 'retangulo.py',
    hint: 'Uma @property sem @setter funciona como campo calculado em tempo real e não pode ser sobrescrita diretamente.',
    template: [
      { type: 'text', text: 'class Retangulo:\n    def __init__(self, largura, altura):\n        self.largura = largura\n        self.altura = altura\n\n    ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    def area(' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '):\n        return ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '\n\nr = Retangulo(5, 4)\nprint(r.area)' },
    ],
    answers: ['@property', 'self', 'self.largura * self.altura'],
    chips: ['@property', '@area.setter', 'self', 'cls', 'self.largura * self.altura', 'largura * altura'],
    successMsg: 'r.area calcula 20 dinamicamente e bloqueia alterações indevidas!',
    renderVisual(slots, isSolved) {
      return renderAccessPanel({
        attrList: [
          {
            icon: '📐',
            name: 'r.area (@property)',
            level: 'Calculada (Read-only)',
            badgeCls: 'bg-cyan-500/20 text-cyan-300',
          },
        ],
        tests: [
          { cmd: 'r = Retangulo(5, 4); r.area', out: '20', outCls: 'text-emerald-300 font-bold' },
          { cmd: 'r.largura = 10; r.area', out: '40  (atualizou automaticamente!)', outCls: 'text-emerald-300' },
        ],
        isSolved,
      });
    },
  },
];

export const ENCAP_BUG_CHALLENGES = [
  {
    id: 'eb-1',
    title: 'Recursão Infinita no Setter (RecursionError)',
    lines: [
      'class Produto:',
      '    @property',
      '    def preco(self):',
      '        return self._preco',
      '    @preco.setter',
      '    def preco(self, valor):',
      '        self.preco = valor',
    ],
    bugLine: 6,
    options: [
      { text: '        self._preco = valor', correct: true },
      { text: '        return self.preco', correct: false },
      { text: '        Produto.preco = valor', correct: false },
    ],
    explanation:
      'Escrever "self.preco = valor" dentro do próprio setter @preco.setter faz o Python chamar o setter infinitamente até causar RecursionError. O correto é gravar no atributo interno "self._preco".',
  },
  {
    id: 'eb-2',
    title: 'AttributeError por Name Mangling (__saldo)',
    lines: [
      'class Carteira:',
      '    def __init__(self, saldo):',
      '        self.__saldo = saldo',
      '    def ver_saldo(self):',
      '        return self.__saldo',
      'c = Carteira(120)',
      'print(c.__saldo)',
    ],
    bugLine: 6,
    options: [
      { text: 'print(c.ver_saldo())', correct: true },
      { text: 'print(Carteira.__saldo)', correct: false },
      { text: 'print(c._saldo)', correct: false },
    ],
    explanation:
      'Atributos com duplo sublinhado (__saldo) sofrem name mangling para _Carteira__saldo e não ficam acessíveis diretamente como c.__saldo fora da classe. Use o método público c.ver_saldo() (ou uma @property).',
  },
  {
    id: 'eb-3',
    title: 'Setter Sobrescrevendo a @property',
    lines: [
      'class Temperatura:',
      '    @property',
      '    def celsius(self):',
      '        return self._c',
      '    @setter',
      '    def celsius(self, v):',
      '        self._c = v',
    ],
    bugLine: 4,
    options: [
      { text: '    @celsius.setter', correct: true },
      { text: '    @property.setter', correct: false },
      { text: '    @Temperatura.setter', correct: false },
    ],
    explanation:
      'Em Python não existe o decorador genérico @setter. É obrigatório usar o nome da property seguido de .setter: @celsius.setter.',
  },
  {
    id: 'eb-4',
    title: 'Regra de Negócio Quebrada Sem Encapsulamento',
    lines: [
      'class Conta:',
      '    def __init__(self, limite):',
      '        self._limite = limite',
      '    def definir_limite(self, v):',
      '        if v >= 0: self._limite = v',
      'conta = Conta(500)',
      'conta._limite = -900',
    ],
    bugLine: 6,
    options: [
      { text: 'conta.definir_limite(-900)', correct: true },
      { text: 'conta.__limite = -900', correct: false },
      { text: 'Conta._limite = -900', correct: false },
    ],
    explanation:
      'Alterar conta._limite diretamente ignora a validação "if v >= 0" e corrompe o estado do objeto. Deve-se sempre usar o método público (ou @property setter) para validar a alteração.',
  },
];
