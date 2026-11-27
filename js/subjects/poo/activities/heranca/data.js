import { escapeHtml } from '../../../../core/utils.js';

function renderInheritanceTree(levels, terminalOutput, isSolved) {
  const treeHtml = levels
    .map((lvl, i) => {
      const borderCls =
        i === 0
          ? 'border-amber-500/50 bg-surface'
          : 'border-accent/50 bg-surface';
      const badgeText = i === 0 ? 'Superclasse (Base)' : i === 1 ? 'Subclasse (Filha)' : 'Subclasse (Nível 3)';
      const badgeCls = i === 0 ? 'bg-amber-500/20 text-amber-400' : 'bg-accent/20 text-accent-light';
      const arrow =
        i > 0
          ? `<div class="flex justify-center py-1 text-amber-400 font-mono text-xs font-bold">▲ herda de</div>`
          : '';

      return `
        ${arrow}
        <div class="border-2 ${borderCls} rounded-xl p-3 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono font-extrabold text-sm text-ink">${escapeHtml(lvl.name)}</span>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full ${badgeCls}">${badgeText}</span>
          </div>
          <div class="font-mono text-xs text-ink-2">${escapeHtml(lvl.members)}</div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="space-y-1">${treeHtml}</div>
    <div class="bg-code border ${isSolved ? 'border-emerald-500/40' : 'border-line-subtle'} rounded-xl p-3 font-mono text-xs sm:text-sm space-y-1">
      <div class="text-slate-400 text-[11px] uppercase font-bold">Saída Terminal Python</div>
      <div class="${isSolved ? 'text-emerald-300 font-bold' : 'text-slate-400'}">
        &gt;&gt;&gt; ${isSolved ? escapeHtml(terminalOutput) : 'Aguardando herança válida...'}
      </div>
    </div>
  `;
}

export const HERANCA_BUILDER_CHALLENGES = [
  {
    id: 'her-1',
    title: 'Herança Simples em Python',
    desc: 'Faça a classe Cachorro herdar de Animal para reaproveitar __init__ e respirar(), adicionando o método próprio latir().',
    filename: 'animal.py',
    hint: 'Em Python, colocamos o nome da superclasse entre parênteses na definição da subclasse: class Cachorro(Animal):',
    template: [
      { type: 'text', text: 'class Animal:\n    def __init__(self, nome):\n        self.nome = nome\n\n    def respirar(self):\n        return f"{self.nome} está respirando"\n\nclass Cachorro(' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '):\n    def latir(' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '):\n        return f"{self.nome}: Au au!"\n\ndog = Cachorro("Rex")\nprint(dog.' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '())' },
    ],
    answers: ['Animal', 'self', 'respirar'],
    chips: ['Animal', 'object', 'self', 'super', 'respirar', 'Cachorro'],
    successMsg: 'Cachorro herdou respirar() de Animal sem reescrever uma linha sequer!',
    renderVisual(slots, isSolved) {
      return renderInheritanceTree(
        [
          { name: 'class Animal', members: 'atributos: nome | métodos: respirar()' },
          {
            name: `class Cachorro(${slots[0] || '???'})`,
            members: 'herda: nome, respirar() | próprio: latir()',
          },
        ],
        'Rex está respirando',
        isSolved
      );
    },
  },
  {
    id: 'her-2',
    title: 'Estendendo o Construtor com super().__init__()',
    desc: 'A subclasse Aluno precisa do atributo nome (tratado por Pessoa) e do novo atributo matricula. Use super() para não repetir código.',
    filename: 'pessoa_aluno.py',
    hint: 'Dentro de Aluno.__init__, chame super().__init__(nome) sem passar self manualmente.',
    template: [
      { type: 'text', text: 'class Pessoa:\n    def __init__(self, nome):\n        self.nome = nome\n\nclass Aluno(' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '):\n    def __init__(self, nome, matricula):\n        ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '.__init__(nome)\n        ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ' = matricula\n\na = Aluno("Sofia", "2026-01")\nprint(a.nome, a.matricula)' },
    ],
    answers: ['Pessoa', 'super()', 'self.matricula'],
    chips: ['Pessoa', 'Aluno', 'super()', 'Pessoa()', 'self.matricula', 'super.matricula'],
    successMsg: 'super().__init__(nome) inicializou a parte Pessoa do objeto Aluno!',
    renderVisual(slots, isSolved) {
      return renderInheritanceTree(
        [
          { name: 'class Pessoa', members: 'self.nome = nome' },
          {
            name: `class Aluno(${slots[0] || '???'})`,
            members: 'chama super().__init__(nome) + self.matricula',
          },
        ],
        'Sofia 2026-01',
        isSolved
      );
    },
  },
  {
    id: 'her-3',
    title: 'Reaproveitando Métodos da Superclasse com super()',
    desc: 'Em CarroEletrico, sobrescreva descrever() aproveitando o retorno de super().descrever() e acrescentando a bateria.',
    filename: 'veiculo.py',
    hint: 'Use super().descrever() dentro do método descrever() da classe filha para estender o texto da classe mãe.',
    template: [
      { type: 'text', text: 'class Veiculo:\n    def __init__(self, marca):\n        self.marca = marca\n    def descrever(self):\n        return f"Veículo {self.marca}"\n\nclass CarroEletrico(Veiculo):\n    def __init__(self, marca, bateria):\n        ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '.__init__(marca)\n        self.bateria = bateria\n\n    def descrever(self):\n        base = ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n        return f"{base} ({self.bateria} kWh)"\n\nc = CarroEletrico("BYD", 60)\nprint(c.' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '())' },
    ],
    answers: ['super()', 'super().descrever()', 'descrever'],
    chips: ['super()', 'Veiculo()', 'super().descrever()', 'self.descrever()', 'descrever', 'bateria'],
    successMsg: 'CarroEletrico estendeu Veiculo com elegância usando super()!',
    renderVisual(slots, isSolved) {
      return renderInheritanceTree(
        [
          { name: 'class Veiculo', members: 'marca | descrever() -> "Veículo <marca>"' },
          {
            name: 'class CarroEletrico(Veiculo)',
            members: 'bateria | descrever() usa super().descrever()',
          },
        ],
        'Veículo BYD (60 kWh)',
        isSolved
      );
    },
  },
  {
    id: 'her-4',
    title: 'Herança Multinível & isinstance()',
    desc: 'Monte uma hierarquia em 3 níveis (Funcionario -> Gerente -> Diretor) e verifique se o objeto diretor também é instância de Funcionario.',
    filename: 'empresa.py',
    hint: 'Diretor herda de Gerente, que herda de Funcionario. isinstance(d, Funcionario) retorna True!',
    template: [
      { type: 'text', text: 'class Funcionario:\n    def __init__(self, nome):\n        self.nome = nome\n\nclass Gerente(' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '):\n    pass\n\nclass Diretor(' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '):\n    pass\n\nd = Diretor("Helena")\nprint(' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '(d, Funcionario))' },
    ],
    answers: ['Funcionario', 'Gerente', 'isinstance'],
    chips: ['Funcionario', 'Gerente', 'Diretor', 'isinstance', 'issubclass', 'type'],
    successMsg: 'Sim! Pela transitividade da herança, todo Diretor é um Gerente e também um Funcionario!',
    renderVisual(slots, isSolved) {
      return renderInheritanceTree(
        [
          { name: 'class Funcionario', members: 'self.nome' },
          { name: `class Gerente(${slots[0] || '???'})`, members: 'herda Funcionario' },
          { name: `class Diretor(${slots[1] || '???'})`, members: 'herda Gerente e Funcionario' },
        ],
        'True',
        isSolved
      );
    },
  },
];

export const HERANCA_INSPECTOR_QUIZ = [
  {
    id: 'hq-1',
    title: 'Verificando Relação com isinstance()',
    diagram: [
      { label: 'class Animal', level: 0 },
      { label: 'class Felino(Animal)', level: 1 },
      { label: 'class Gato(Felino)', level: 2 },
    ],
    code: `mimi = Gato()
print(isinstance(mimi, Animal))`,
    question: 'Qual será a saída exibida no terminal Python?',
    options: ['True', 'False', 'TypeError', 'None'],
    answer: 'True',
    explanation:
      'Gato herda de Felino, que herda de Animal. Como a herança representa relação "é um", isinstance(mimi, Animal) retorna True.',
  },
  {
    id: 'hq-2',
    title: 'Subclasses Irmãs com issubclass()',
    diagram: [
      { label: 'class Veiculo', level: 0 },
      { label: 'class Carro(Veiculo)   |   class Moto(Veiculo)', level: 1 },
    ],
    code: `print(issubclass(Carro, Moto))`,
    question: 'Carro e Moto herdam de Veiculo. O que issubclass(Carro, Moto) retorna?',
    options: ['False', 'True', 'AttributeError', 'Veiculo'],
    answer: 'False',
    explanation:
      'Carro e Moto são classes "irmãs" (ambas filhas de Veiculo), mas Carro NÃO herda de Moto. Portanto, retorna False.',
  },
  {
    id: 'hq-3',
    title: 'Sobrescrita + Busca na Hierarquia',
    diagram: [
      { label: 'class Forma -> area() retorna 0', level: 0 },
      { label: 'class Quadrado(Forma) -> area() retorna lado ** 2', level: 1 },
    ],
    code: `q = Quadrado(5)
print(q.area())`,
    question: 'Qual método area() o Python executa primeiro para o objeto q?',
    options: ['25 (executa Quadrado.area)', '0 (executa Forma.area)', 'TypeError', '0 e 25'],
    answer: '25 (executa Quadrado.area)',
    explanation:
      'A busca de métodos (MRO) começa sempre pela própria classe do objeto (Quadrado). Só sobe para Forma se o método não existir em Quadrado.',
  },
  {
    id: 'hq-4',
    title: 'MRO (Method Resolution Order) em Herança Múltipla',
    diagram: [
      { label: 'class A: msg = "A"   |   class B: msg = "B"', level: 0 },
      { label: 'class C(A, B): pass', level: 1 },
    ],
    code: `obj = C()
print(obj.msg)`,
    question: 'Na herança múltipla class C(A, B), qual valor de msg é encontrado pelo MRO do Python?',
    options: ['"A"', '"B"', '"AB"', 'AmbiguityError'],
    answer: '"A"',
    explanation:
      'O algoritmo C3 Linearization (MRO) do Python pesquisa da esquerda para a direita na lista de bases: [C, A, B, object]. Como A vem antes de B, encontra "A".',
  },
  {
    id: 'hq-5',
    title: 'Uso Incorreto de super() vs Atributo Próprio',
    diagram: [
      { label: 'class Conta -> __init__(self, titular)', level: 0 },
      { label: 'class ContaVIP(Conta) -> chama super().__init__(titular)', level: 1 },
    ],
    code: `vip = ContaVIP("Bruno")
print(vip.titular)`,
    question: 'O que acontece ao acessar vip.titular?',
    options: ['"Bruno"', 'AttributeError', 'None', '"ContaVIP"'],
    answer: '"Bruno"',
    explanation:
      'Como ContaVIP.__init__ chamou super().__init__(titular), o atributo self.titular foi criado na instância vip e recebe "Bruno".',
  },
];
