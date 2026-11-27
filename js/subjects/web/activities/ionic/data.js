export const IONIC_BUILDER_CHALLENGES = [
  {
    id: 'ib1',
    title: 'Estrutura Básica de Página Ionic',
    desc: 'Complete o cabeçalho superior, a barra de ferramentas, o título do aplicativo e a área principal de conteúdo.',
    hint: 'Toda página Ionic começa com <ion-header>, dentro dele vai <ion-toolbar> e <ion-title>. Abaixo do cabeçalho fica o corpo da tela: <ion-content>.',
    explanation:
      'Excelente! <ion-header> fixa o topo, <ion-toolbar> estiliza a barra, <ion-title> exibe o nome da tela e <ion-content> cria a área rolável principal.',
    answers: ['<ion-header>', '<ion-toolbar>', '<ion-title>', '<ion-content>'],
    chips: ['<ion-header>', '<ion-toolbar>', '<ion-title>', '<ion-content>', '<ion-footer>', '<ion-card>'],
    template: [
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n  ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n    ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: 'Meu App Escolar</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n' },
      { type: 'slot', index: 3 },
      { type: 'text', text: '\n  <h2>Bem-vindo!</h2>\n  <p>Primeira tela criada com Ionic.</p>\n</ion-content>' },
    ],
    renderPreview: (vals) => {
      const hasHeader = vals[0] === '<ion-header>';
      const hasToolbar = vals[1] === '<ion-toolbar>';
      const hasTitle = vals[2] === '<ion-title>';
      const hasContent = vals[3] === '<ion-content>';
      return `
        <div class="transition-all ${hasHeader ? '' : 'opacity-40 border-b-2 border-dashed border-slate-400'}">
          <div class="${hasToolbar ? 'bg-[#3880ff] text-white shadow-md' : 'bg-slate-300 text-slate-600'} px-4 py-3.5 transition-all">
            <div class="${hasTitle ? 'font-bold text-lg tracking-tight' : 'text-xs italic opacity-70'}">
              ${hasTitle ? 'Meu App Escolar' : '[Aguardando título...]'}
            </div>
          </div>
        </div>
        <div class="flex-1 p-5 transition-all ${hasContent ? 'bg-white' : 'bg-slate-200/70 flex items-center justify-center'}">
          ${
            hasContent
              ? `
                <div class="space-y-3">
                  <div class="inline-block px-3 py-1 rounded-full bg-blue-100 text-[#3880ff] text-xs font-bold">Página Ativa</div>
                  <h4 class="text-xl font-extrabold text-slate-800">Bem-vindo!</h4>
                  <p class="text-sm text-slate-600 leading-relaxed">Primeira tela criada com Ionic Framework.</p>
                </div>
              `
              : `<span class="text-xs font-bold text-slate-500 border-2 border-dashed border-slate-400 px-3 py-2 rounded-xl">Área &lt;ion-content&gt; vazia</span>`
          }
        </div>
      `;
    },
  },
  {
    id: 'ib2',
    title: 'Cartão de Conteúdo (Ionic Card)',
    desc: 'Monte um card de aviso escolar usando o contêiner de cartão, cabeçalho, título e corpo de texto.',
    hint: 'O elemento externo é <ion-card>. Dentro dele temos <ion-card-header> (que guarda o <ion-card-title>) e depois <ion-card-content>.',
    explanation:
      'Perfeito! Os cartões (<ion-card>) agrupam informações com sombra e bordas arredondadas no padrão mobile.',
    answers: ['<ion-card>', '<ion-card-header>', '<ion-card-title>', '<ion-card-content>'],
    chips: ['<ion-card>', '<ion-card-header>', '<ion-card-title>', '<ion-card-content>', '<ion-list>', '<ion-button>'],
    template: [
      { type: 'text', text: '<ion-content>\n  ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n      ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: 'Feira de Tecnologia</ion-card-title>\n    </ion-card-header>\n    ' },
      { type: 'slot', index: 3 },
      { type: 'text', text: '\n      Sexta-feira às 14h no laboratório.\n    </ion-card-content>\n  </ion-card>\n</ion-content>' },
    ],
    renderPreview: (vals) => {
      const c = vals[0] === '<ion-card>';
      const h = vals[1] === '<ion-card-header>';
      const t = vals[2] === '<ion-card-title>';
      const body = vals[3] === '<ion-card-content>';
      return `
        <div class="bg-[#3880ff] text-white px-4 py-3 font-bold text-base shadow-sm">Avisos</div>
        <div class="flex-1 p-4 bg-[#f4f5f8]">
          <div class="transition-all ${c ? 'bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden' : 'border-2 border-dashed border-slate-400 rounded-xl p-2 bg-slate-200/50'}">
            <div class="h-24 bg-gradient-to-r from-[#3880ff] to-indigo-500 flex items-center justify-center text-white text-3xl">🚀</div>
            <div class="${h ? 'px-4 pt-4 pb-1' : 'p-2 opacity-50'}">
              <div class="${t ? 'text-lg font-extrabold text-slate-900' : 'text-xs italic text-slate-500'}">
                ${t ? 'Feira de Tecnologia' : '[Título do card]'}
              </div>
            </div>
            <div class="${body ? 'px-4 pb-4 pt-1 text-sm text-slate-600' : 'p-2 text-xs italic text-slate-400'}">
              ${body ? 'Sexta-feira às 14h no laboratório de informática.' : '[Conteúdo do card]'}
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'ib3',
    title: 'Lista Interativa de Tarefas',
    desc: 'Crie uma lista mobile com linhas, rótulo de texto e caixa de seleção (checkbox).',
    hint: 'Comece com <ion-list>, crie cada linha com <ion-item>, coloque o texto em <ion-label> e a caixinha com <ion-checkbox>.',
    explanation:
      'Muito bem! <ion-list> + <ion-item> é a dupla mais usada em apps mobile para organizar menus, contatos e checklists.',
    answers: ['<ion-list>', '<ion-item>', '<ion-label>', '<ion-checkbox>'],
    chips: ['<ion-list>', '<ion-item>', '<ion-label>', '<ion-checkbox>', '<ion-input>', '<ion-fab>'],
    template: [
      { type: 'text', text: '<ion-content>\n  ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n      ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: 'Estudar Ionic</ion-label>\n      ' },
      { type: 'slot', index: 3 },
      { type: 'text', text: '</ion-checkbox>\n    </ion-item>\n  </ion-list>\n</ion-content>' },
    ],
    renderPreview: (vals) => {
      const list = vals[0] === '<ion-list>';
      const item = vals[1] === '<ion-item>';
      const label = vals[2] === '<ion-label>';
      const cb = vals[3] === '<ion-checkbox>';
      return `
        <div class="bg-[#3880ff] text-white px-4 py-3 font-bold text-base shadow-sm">Minhas Tarefas</div>
        <div class="flex-1 p-4 bg-[#f4f5f8]">
          <div class="${list ? 'bg-white rounded-xl shadow-sm divide-y divide-slate-200 overflow-hidden' : 'border-2 border-dashed border-slate-400 rounded-xl p-2'}">
            <div class="${item ? 'px-4 py-3.5 flex items-center justify-between' : 'p-2 opacity-60 flex items-center justify-between'}">
              <span class="${label ? 'font-semibold text-slate-800 text-sm' : 'text-xs italic text-slate-400'}">
                ${label ? 'Estudar Ionic' : '[ion-label]'}
              </span>
              <span class="${cb ? 'w-6 h-6 rounded-md bg-[#3880ff] text-white flex items-center justify-center text-xs font-bold shadow' : 'w-6 h-6 rounded border-2 border-dashed border-slate-400'}">
                ${cb ? '✓' : ''}
              </span>
            </div>
            <div class="${item ? 'px-4 py-3.5 flex items-center justify-between opacity-65' : 'hidden'}">
              <span class="font-semibold text-slate-700 text-sm">Criar projeto Web</span>
              <span class="w-6 h-6 rounded-md border-2 border-slate-300"></span>
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: 'ib4',
    title: 'Formulário de Login Mobile',
    desc: 'Construa uma tela de acesso com item de formulário, campo de entrada de texto e botão de largura total (expand="block").',
    hint: 'Envolva o campo de texto em <ion-item>, use <ion-input> para digitar o e-mail e <ion-button expand="block"> para o botão largo.',
    explanation:
      'Show! O atributo expand="block" no <ion-button> faz o botão ocupar 100% da largura, padrão essencial para telas touch.',
    answers: ['<ion-item>', '<ion-input>', '<ion-button expand="block">'],
    chips: ['<ion-item>', '<ion-input>', '<ion-button expand="block">', '<ion-checkbox>', '<ion-header>'],
    template: [
      { type: 'text', text: '<ion-content class="ion-padding">\n  ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: ' label="E-mail" type="email"></ion-input>\n  </ion-item>\n\n  ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: '\n    Entrar\n  </ion-button>\n</ion-content>' },
    ],
    renderPreview: (vals) => {
      const item = vals[0] === '<ion-item>';
      const input = vals[1] === '<ion-input>';
      const btn = vals[2] === '<ion-button expand="block">';
      return `
        <div class="bg-[#3880ff] text-white px-4 py-3 font-bold text-base shadow-sm">Login do Aluno</div>
        <div class="flex-1 p-5 bg-white flex flex-col justify-center gap-4">
          <div class="text-center mb-2">
            <div class="w-14 h-14 mx-auto rounded-2xl bg-blue-100 text-[#3880ff] flex items-center justify-center text-2xl font-black mb-2">🔐</div>
            <div class="font-extrabold text-slate-800">Portal Escolar</div>
          </div>
          <div class="${item ? 'border border-slate-300 rounded-xl px-3 py-2.5 bg-slate-50' : 'border-2 border-dashed border-slate-400 rounded-xl p-2'}">
            <div class="text-[11px] font-bold text-slate-500">E-mail</div>
            <div class="${input ? 'text-sm text-slate-800 font-medium mt-0.5' : 'text-xs italic text-slate-400'}">
              ${input ? 'aluno@escola.edu.br' : '[Aguardando ion-input]'}
            </div>
          </div>
          <div class="${btn ? 'w-full py-3 rounded-xl bg-[#3880ff] text-white font-bold text-center shadow-md shadow-blue-500/30 text-sm' : 'w-full py-2.5 rounded-xl border-2 border-dashed border-slate-400 text-slate-400 text-center text-xs'}">
            ${btn ? 'ENTRAR' : '[Botão expand="block"]'}
          </div>
        </div>
      `;
    },
  },
  {
    id: 'ib5',
    title: 'Botão Flutuante (FAB) e Rodapé',
    desc: 'Adicione um botão de ação flutuante no canto da tela com ícone interno e finalize a página com um rodapé fixo.',
    hint: 'O contêiner flutuante é <ion-fab>, o botão redondo é <ion-fab-button>, o símbolo dentro dele é <ion-icon>, e a barra inferior é <ion-footer>.',
    explanation:
      'Excelente! O <ion-fab> destaca a ação principal da tela (como "+" para adicionar), enquanto o <ion-footer> fixa informações ou menus na base.',
    answers: ['<ion-fab>', '<ion-fab-button>', '<ion-icon>', '<ion-footer>'],
    chips: ['<ion-fab>', '<ion-fab-button>', '<ion-icon>', '<ion-footer>', '<ion-header>', '<ion-card>'],
    template: [
      { type: 'text', text: '<ion-content>\n  ' },
      { type: 'slot', index: 0 },
      { type: 'text', text: '\n    ' },
      { type: 'slot', index: 1 },
      { type: 'text', text: '\n      ' },
      { type: 'slot', index: 2 },
      { type: 'text', text: ' name="add"></ion-icon>\n    </ion-fab-button>\n  </ion-fab>\n</ion-content>\n\n' },
      { type: 'slot', index: 3 },
      { type: 'text', text: '\n  <ion-toolbar><ion-title>Rodapé</ion-title></ion-toolbar>\n</ion-footer>' },
    ],
    renderPreview: (vals) => {
      const fab = vals[0] === '<ion-fab>';
      const fabBtn = vals[1] === '<ion-fab-button>';
      const icon = vals[2] === '<ion-icon>';
      const footer = vals[3] === '<ion-footer>';
      return `
        <div class="bg-[#3880ff] text-white px-4 py-3 font-bold text-base shadow-sm">Notas Rápidas</div>
        <div class="flex-1 p-4 bg-[#f4f5f8] relative">
          <div class="bg-white rounded-xl p-3.5 shadow-sm text-xs text-slate-600 mb-2">📌 Revisar tags do Ionic</div>
          <div class="bg-white rounded-xl p-3.5 shadow-sm text-xs text-slate-600">📌 Entregar atividade Web</div>
          <div class="absolute bottom-4 right-4 transition-all ${fab ? '' : 'opacity-40'}">
            <div class="${fabBtn ? 'w-14 h-14 rounded-full bg-[#3880ff] text-white shadow-xl flex items-center justify-center' : 'w-14 h-14 rounded-full border-2 border-dashed border-slate-400 flex items-center justify-center text-slate-400'}">
              <span class="${icon ? 'text-3xl font-light leading-none' : 'text-xs'}">${icon ? '+' : '?'}</span>
            </div>
          </div>
        </div>
        <div class="${footer ? 'bg-slate-800 text-white px-4 py-3 text-center text-sm font-bold' : 'bg-slate-300 text-slate-500 px-4 py-3 text-center text-xs border-t-2 border-dashed border-slate-400'}">
          ${footer ? 'Rodapé do App' : '[Aguardando ion-footer]'}
        </div>
      `;
    },
  },
];

export const IONIC_QUIZ_QUESTIONS = [
  {
    id: 'iq1',
    desc: 'Interruptor deslizante muito usado em telas de Configurações para ligar ou desligar recursos (ex: Modo Escuro, Notificações).',
    answer: '<ion-toggle>',
    options: ['<ion-toggle>', '<ion-checkbox>', '<ion-range>', '<ion-radio>'],
    explanation: '<ion-toggle> funciona como um interruptor booleano (ligado/desligado) com animação suave.',
    visual: `
      <div class="w-full bg-white rounded-2xl p-4 shadow-md flex items-center justify-between border border-slate-200">
        <span class="font-bold text-slate-800 text-base">Notificações</span>
        <div class="w-14 h-8 bg-[#3880ff] rounded-full p-1 flex justify-end items-center shadow-inner">
          <div class="w-6 h-6 bg-white rounded-full shadow"></div>
        </div>
      </div>
    `,
  },
  {
    id: 'iq2',
    desc: 'Pequeno selo colorido usado para exibir contadores de notificações, mensagens não lidas ou status rápido.',
    answer: '<ion-badge>',
    options: ['<ion-chip>', '<ion-badge>', '<ion-avatar>', '<ion-label>'],
    explanation: '<ion-badge> destaca números ou rótulos curtos, geralmente ao lado de itens de lista ou ícones.',
    visual: `
      <div class="w-full bg-white rounded-2xl p-4 shadow-md flex items-center justify-between border border-slate-200">
        <span class="font-bold text-slate-800 text-base">Mensagens</span>
        <span class="px-3 py-1 rounded-full bg-[#eb445a] text-white font-extrabold text-sm shadow">12</span>
      </div>
    `,
  },
  {
    id: 'iq3',
    desc: 'Elemento em formato de pílula que pode combinar ícone, texto e botão de remover, ideal para filtros e categorias.',
    answer: '<ion-chip>',
    options: ['<ion-badge>', '<ion-button>', '<ion-chip>', '<ion-card>'],
    explanation: '<ion-chip> representa entidades compactas como tags, filtros selecionados ou contatos.',
    visual: `
      <div class="flex flex-wrap gap-2 justify-center">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-[#3880ff] font-bold text-sm shadow-sm">
          <span class="w-6 h-6 rounded-full bg-[#3880ff] text-white flex items-center justify-center text-xs">JS</span>
          <span>JavaScript</span>
          <span class="opacity-70 font-black">×</span>
        </div>
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-bold text-sm shadow-sm">
          <span>HTML5</span>
          <span class="opacity-70 font-black">×</span>
        </div>
      </div>
    `,
  },
  {
    id: 'iq4',
    desc: 'Barra deslizante horizontal que permite ao usuário escolher um valor dentro de um intervalo (ex: volume ou brilho).',
    answer: '<ion-range>',
    options: ['<ion-progress-bar>', '<ion-range>', '<ion-segment>', '<ion-toggle>'],
    explanation: '<ion-range> cria um slider touch-friendly para selecionar valores numéricos contínuos ou em passos.',
    visual: `
      <div class="w-full bg-white rounded-2xl p-5 shadow-md border border-slate-200 space-y-3">
        <div class="flex justify-between text-xs font-bold text-slate-500"><span>🔉 Volume</span><span class="text-[#3880ff]">70%</span></div>
        <div class="relative h-2 bg-slate-200 rounded-full flex items-center">
          <div class="w-[70%] h-2 bg-[#3880ff] rounded-full"></div>
          <div class="w-6 h-6 bg-white border-2 border-[#3880ff] rounded-full shadow-md -ml-3"></div>
        </div>
      </div>
    `,
  },
  {
    id: 'iq5',
    desc: 'Grupo de botões horizontais conectados que funciona como abas internas para alternar entre visualizações na mesma tela.',
    answer: '<ion-segment>',
    options: ['<ion-toolbar>', '<ion-list>', '<ion-segment>', '<ion-footer>'],
    explanation: '<ion-segment> agrupa <ion-segment-button> para alternar rapidamente filtros ou seções da página.',
    visual: `
      <div class="w-full bg-slate-200 p-1 rounded-xl grid grid-cols-3 gap-1 shadow-inner">
        <div class="bg-white text-[#3880ff] font-extrabold text-xs py-2.5 rounded-lg text-center shadow">Todos</div>
        <div class="text-slate-600 font-bold text-xs py-2.5 rounded-lg text-center">Ativos</div>
        <div class="text-slate-600 font-bold text-xs py-2.5 rounded-lg text-center">Arquiv.</div>
      </div>
    `,
  },
  {
    id: 'iq6',
    desc: 'Campo especializado com ícone de lupa e botão de limpar, criado para pesquisar itens em listas ou catálogos.',
    answer: '<ion-searchbar>',
    options: ['<ion-input>', '<ion-searchbar>', '<ion-textarea>', '<ion-select>'],
    explanation: '<ion-searchbar> já traz estilo nativo de busca mobile, ícone de lupa e evento de filtragem.',
    visual: `
      <div class="w-full bg-white rounded-2xl px-4 py-3 shadow-md border border-slate-200 flex items-center gap-3">
        <span class="text-slate-400 text-lg">🔍</span>
        <span class="text-slate-400 text-sm font-medium flex-1">Buscar componente...</span>
        <span class="w-5 h-5 rounded-full bg-slate-200 text-slate-500 text-xs flex items-center justify-center font-bold">×</span>
      </div>
    `,
  },
  {
    id: 'iq7',
    desc: 'Indicador circular animado usado para mostrar ao usuário que dados estão sendo carregados da internet.',
    answer: '<ion-spinner>',
    options: ['<ion-spinner>', '<ion-badge>', '<ion-icon>', '<ion-avatar>'],
    explanation: '<ion-spinner> exibe animações de carregamento adaptadas ao estilo Android ou iOS.',
    visual: `
      <div class="flex flex-col items-center gap-3 bg-white px-8 py-6 rounded-2xl shadow-md border border-slate-200">
        <div class="ionic-spinner"></div>
        <span class="text-xs font-bold text-slate-500">Carregando dados...</span>
      </div>
    `,
  },
  {
    id: 'iq8',
    desc: 'Componente circular que enquadra a foto de perfil de um usuário em listas, chats ou menus laterais.',
    answer: '<ion-avatar>',
    options: ['<ion-thumbnail>', '<ion-card>', '<ion-avatar>', '<ion-chip>'],
    explanation: '<ion-avatar> transforma automaticamente uma imagem <img> em um retrato circular perfeito.',
    visual: `
      <div class="w-full bg-white rounded-2xl p-4 shadow-md border border-slate-200 flex items-center gap-4">
        <div class="w-16 h-16 rounded-full bg-gradient-to-br from-[#3880ff] to-emerald-400 flex items-center justify-center text-white text-2xl font-black shadow-md shrink-0">
          👩‍💻
        </div>
        <div>
          <div class="font-extrabold text-slate-800 text-base">Ana Clara</div>
          <div class="text-xs text-slate-500 font-medium">Turma 2º DS • Online</div>
        </div>
      </div>
    `,
  },
];
