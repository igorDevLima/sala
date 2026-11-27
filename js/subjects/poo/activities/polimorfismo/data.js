import { escapeHtml } from '../../../../core/utils.js';

export const POLY_ARENA_SCENARIOS = [
  {
    id: 'arena-pag',
    title: 'Sobrescrita Polimórfica: Processador de Pagamentos',
    subtitle: 'Mesma chamada metodo.pagar(100), comportamentos especializados',
    desc: 'Adicione pelo menos 2 meios de pagamento diferentes na fila e execute o loop polimórfico.',
    loopCode: `def processar_lote(metodos, valor):
    for m in metodos:
        print(m.pagar(valor))

processar_lote(fila, 100)`,
    variants: [
      {
        id: 'pix',
        className: 'Pix',
        icon: '⚡',
        tag: 'Herda de Pagamento',
        snippet: 'def pagar(self, v):\n    return f"Pix: R$ {v:.2f} instantâneo (0% taxa)"',
        output: 'Pix: R$ 100.00 instantâneo (0% taxa)',
        colorCls: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400',
      },
      {
        id: 'cartao',
        className: 'CartaoCredito',
        icon: '💳',
        tag: 'Herda de Pagamento',
        snippet: 'def pagar(self, v):\n    return f"Cartão: R$ {v * 1.05:.2f} (5% taxa)"',
        output: 'Cartão: R$ 105.00 (5% taxa)',
        colorCls: 'border-accent/50 bg-accent/15 text-accent-light',
      },
      {
        id: 'boleto',
        className: 'Boleto',
        icon: '🧾',
        tag: 'Herda de Pagamento',
        snippet: 'def pagar(self, v):\n    return f"Boleto: R$ {v:.2f} (compensa em 2 dias)"',
        output: 'Boleto: R$ 100.00 (compensa em 2 dias)',
        colorCls: 'border-amber-500/50 bg-amber-500/15 text-amber-400',
      },
    ],
  },
  {
    id: 'arena-duck',
    title: 'Duck Typing: Canais de Notificação',
    subtitle: '"Se anda como pato e grasna como pato..."',
    desc: 'Em Python, objetos de classes sem herança comum funcionam no mesmo loop se implementarem .enviar(msg). Teste pelo menos 2 canais!',
    loopCode: `def notificar_todos(canais, msg):
    for c in canais:
        print(c.enviar(msg))

notificar_todos(fila, "Aula começou!")`,
    variants: [
      {
        id: 'email',
        className: 'Email',
        icon: '📧',
        tag: 'Classe independente',
        snippet: 'def enviar(self, msg):\n    return f"[SMTP] E-mail: {msg}"',
        output: '[SMTP] E-mail: Aula começou!',
        colorCls: 'border-cyan-500/50 bg-cyan-500/15 text-cyan-300',
      },
      {
        id: 'sms',
        className: 'SMS',
        icon: '📱',
        tag: 'Classe independente',
        snippet: 'def enviar(self, msg):\n    return f"[Operadora] SMS: {msg}"',
        output: '[Operadora] SMS: Aula começou!',
        colorCls: 'border-purple-500/50 bg-purple-500/15 text-purple-400',
      },
      {
        id: 'webhook',
        className: 'DiscordBot',
        icon: '🤖',
        tag: 'Classe independente',
        snippet: 'def enviar(self, msg):\n    return f"[Webhook] @todos {msg}"',
        output: '[Webhook] @todos Aula começou!',
        colorCls: 'border-rose-500/50 bg-rose-500/15 text-rose-400',
      },
    ],
  },
  {
    id: 'arena-formas',
    title: 'Contrato Abstrato (ABC): Cálculo de Áreas',
    subtitle: 'Subclasses de Forma(ABC) implementam calcular_area()',
    desc: 'Monte uma lista heterogênea com pelo menos 2 formas geométricas diferentes e execute o cálculo polimórfico.',
    loopCode: `for forma in fila:
    print(f"{type(forma).__name__}: {forma.calcular_area()}")`,
    variants: [
      {
        id: 'circulo',
        className: 'Circulo(raio=3)',
        icon: '⚪',
        tag: 'Implementa Forma(ABC)',
        snippet: 'def calcular_area(self):\n    return round(3.14 * self.r ** 2, 2)',
        output: 'Circulo: 28.26',
        colorCls: 'border-amber-500/50 bg-amber-500/15 text-amber-400',
      },
      {
        id: 'retangulo',
        className: 'Retangulo(4, 5)',
        icon: '▭',
        tag: 'Implementa Forma(ABC)',
        snippet: 'def calcular_area(self):\n    return self.larg * self.alt',
        output: 'Retangulo: 20',
        colorCls: 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400',
      },
      {
        id: 'triangulo',
        className: 'Triangulo(6, 4)',
        icon: '🔺',
        tag: 'Implementa Forma(ABC)',
        snippet: 'def calcular_area(self):\n    return (self.base * self.alt) / 2',
        output: 'Triangulo: 12.0',
        colorCls: 'border-purple-500/50 bg-purple-500/15 text-purple-400',
      },
    ],
  },
];

export const POLY_BUILDER_CHALLENGES = [
  {
    id: 'poly-1',
    title: 'Sobrescrita de Método (Override) em Loop',
    desc: 'Cada animal sobrescreve falar(self). Complete a chamada polimórfica que percorre a lista animais sem usar if/elif.',
    filename: 'polimorfismo_animais.py',
    hint: 'Como tanto Gato quanto Pato possuem o método falar(), basta chamar bicho.falar() dentro do for!',
    template: [
      { type: 'text', text: 'class Animal:\n    def falar(self):\n        return "..."\n\nclass Gato(Animal):\n    def falar(self):\n        return "Miau!"\n\nclass Pato(Animal):\n    def falar(self):\n        return "Quack!"\n\nanimais = [' },
      { type: 'slot', index: 0 },
      { type: 'text', text: ', ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: ']\nfor bicho in animais:\n    print(' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ')' },
    ],
    answers: ['Gato()', 'Pato()', 'bicho.falar()'],
    chips: ['Gato()', 'Pato()', 'Animal', 'bicho.falar()', 'Animal.falar()', 'if isinstance'],
    successMsg: 'Sem nenhum if/elif! O Python resolve falar() dinamicamente conforme cada objeto.',
    renderVisual(slots, isSolved) {
      return `
        <div class="bg-surface border border-line-subtle rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Despacho Dinâmico em Tempo de Execução</div>
          <div class="space-y-1.5 font-mono text-xs">
            <div class="bg-code px-3 py-2 rounded-lg text-slate-300">
              1º item (${escapeHtml(slots[0] || '???')}) ➔ <span class="text-emerald-300">${isSolved ? '"Miau!"' : '...'}</span>
            </div>
            <div class="bg-code px-3 py-2 rounded-lg text-slate-300">
              2º item (${escapeHtml(slots[1] || '???')}) ➔ <span class="text-emerald-300">${isSolved ? '"Quack!"' : '...'}</span>
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'poly-2',
    title: 'Classes Abstratas com ABC e @abstractmethod',
    desc: 'Impeça a instanciação direta de Forma obrigando todas as subclasses a implementar area(self).',
    filename: 'forma_abc.py',
    hint: 'Importe ABC e abstractmethod de abc, faça Forma herdar de ABC e decore area() com @abstractmethod.',
    template: [
      { type: 'text', text: 'from abc import ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: ', ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n\nclass Forma(ABC):\n    ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '\n    def area(self):\n        pass\n\nclass Quadrado(Forma):\n    def __init__(self, lado):\n        self.lado = lado\n    def area(self):\n        return self.lado ** 2' },
    ],
    answers: ['ABC', 'abstractmethod', '@abstractmethod'],
    chips: ['ABC', 'abstractmethod', '@abstractmethod', '@property', 'object', '@override'],
    successMsg: 'Se alguém tentar Forma() direto, o Python agora lança TypeError protegendo o contrato!',
    renderVisual(slots, isSolved) {
      return `
        <div class="bg-surface border border-line-subtle rounded-2xl p-3.5 space-y-2.5">
          <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Verificação do Contrato ABC</div>
          <div class="bg-code rounded-xl p-3 font-mono text-xs space-y-1.5">
            <div class="text-slate-300">&gt;&gt;&gt; f = Forma()</div>
            <div class="${isSolved ? 'text-rose-400' : 'text-slate-500'}">${
        isSolved
          ? "TypeError: Can't instantiate abstract class Forma without an implementation for abstract method 'area'"
          : 'Aguardando @abstractmethod...'
      }</div>
          </div>
          <div class="bg-code rounded-xl p-3 font-mono text-xs space-y-1.5">
            <div class="text-slate-300">&gt;&gt;&gt; q = Quadrado(4); q.area()</div>
            <div class="${isSolved ? 'text-emerald-300 font-bold' : 'text-slate-500'}">${isSolved ? '16' : '...'}</div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'poly-3',
    title: 'Duck Typing (Polimorfismo sem Herança)',
    desc: 'Em Python não é obrigatório herdar da mesma classe para ter polimorfismo: basta ter o método esperado!',
    filename: 'duck_typing.py',
    hint: 'A função decolar(algo) não checa o tipo: ela apenas chama algo.voar().',
    template: [
      { type: 'text', text: 'class Aguia:\n    def voar(self):\n        return "Águia planando!"\n\nclass Aviao:\n    def ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '(self):\n        return "Avião decolando!"\n\ndef iniciar_voo(entidade):\n    return ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n\nprint(iniciar_voo(' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '))' },
    ],
    answers: ['voar', 'entidade.voar()', ['Aviao()', 'Aguia()']],
    chips: ['voar', 'decolar', 'entidade.voar()', 'Aviao.voar()', 'Aviao()', 'Aguia()'],
    successMsg: 'Isso é Duck Typing: iniciar_voo() aceita tanto Aguia() quanto Aviao()!',
    renderVisual(slots, isSolved) {
      const chosen = slots[2] === 'Aguia()' ? 'Águia planando!' : 'Avião decolando!';
      return `
        <div class="bg-surface border border-line-subtle rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Tipagem Dinâmica (Duck Typing)</div>
          <p class="text-xs text-ink-2">
            Aguia e Aviao não compartilham superclasse, mas ambos respondem a <code class="font-mono text-purple-400">.voar()</code>.
          </p>
          <div class="bg-code rounded-xl p-3 font-mono text-xs">
            <div class="text-slate-400">&gt;&gt;&gt; iniciar_voo(${escapeHtml(slots[2] || '...')})</div>
            <div class="${isSolved ? 'text-emerald-300 font-bold' : 'text-slate-500'}">${isSolved ? chosen : '...'}</div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'poly-4',
    title: 'Sobrecarga de Operadores (__add__)',
    desc: 'Implemente o método mágico __add__ na classe Vetor2D para que o operador + some dois vetores diretamente.',
    filename: 'vetor_dunder.py',
    hint: 'O operador + chama a.__add__(b) por baixo dos panos e deve retornar um novo objeto Vetor2D.',
    template: [
      { type: 'text', text: 'class Vetor2D:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '(self, outro):\n        return ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '(self.x + outro.x, self.y + outro.y)\n\nv1 = Vetor2D(2, 3)\nv2 = Vetor2D(4, 1)\nv3 = ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '\nprint(v3.x, v3.y)' },
    ],
    answers: ['__add__', 'Vetor2D', 'v1 + v2'],
    chips: ['__add__', '__sum__', 'Vetor2D', 'self', 'v1 + v2', 'v1.add(v2)'],
    successMsg: 'Polimorfismo de operador! Agora "+" funciona perfeitamente com seus objetos Vetor2D.',
    renderVisual(slots, isSolved) {
      return `
        <div class="bg-surface border border-line-subtle rounded-2xl p-3.5 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wider text-purple-400">Dunder Method (__add__)</div>
          <div class="bg-code rounded-xl p-3 font-mono text-xs space-y-1">
            <div class="text-slate-300">v1 + v2  ➔  v1.__add__(v2)</div>
            <div class="${isSolved ? 'text-emerald-300 font-bold' : 'text-slate-500'}">
              ${isSolved ? '>>> 6 4   # Vetor2D(2+4, 3+1)' : 'Aguardando __add__...'}
            </div>
          </div>
        </div>
      `;
    },
  },
];
