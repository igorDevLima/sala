export const SEMANTIC_ZONES = [
  { id: 'header', tag: '<header>', label: 'Cabeçalho do Site', desc: 'Logo, título principal e banner do topo', code: '<header><h1>Portal Tech</h1></header>' },
  { id: 'nav', tag: '<nav>', label: 'Menu de Navegação', desc: 'Links principais: Início, Cursos, Contato', code: '<nav><a href="#">Início</a> <a href="#">Cursos</a></nav>' },
  { id: 'main', tag: '<main>', label: 'Conteúdo Principal', desc: 'Região central única da página', code: '<main> <!-- Conteúdo principal --> </main>' },
  { id: 'article', tag: '<article>', label: 'Artigo / Postagem', desc: 'Texto independente (notícia ou aula)', code: '<article><h2>Aula de HTML5</h2><p>...</p></article>' },
  { id: 'aside', tag: '<aside>', label: 'Barra Lateral', desc: 'Conteúdo complementar, links extras ou avisos', code: '<aside><h3>Links Úteis</h3></aside>' },
  { id: 'footer', tag: '<footer>', label: 'Rodapé da Página', desc: 'Direitos autorais e informações da escola', code: '<footer>© 2026 Escola Técnica</footer>' },
];

export const HTML_BUGS_CHALLENGES = [
  {
    id: 'bug1',
    title: 'Imagem que não carrega',
    lines: [
      '<section>',
      '  <h2>Galeria da Escola</h2>',
      '  <img href="foto-turma.jpg" alt="Turma de Web">',
      '</section>',
    ],
    bugLine: 2,
    options: [
      { text: '<img src="foto-turma.jpg" alt="Turma de Web">', correct: true },
      { text: '<img link="foto-turma.jpg" alt="Turma de Web">', correct: false },
      { text: '<img url="foto-turma.jpg" alt="Turma de Web">', correct: false },
    ],
    explanation: 'A tag <img> usa o atributo src (source) para indicar o caminho da imagem, e não href (que pertence a links <a>).',
  },
  {
    id: 'bug2',
    title: 'Link vazando para o resto do texto',
    lines: [
      '<p>',
      '  Acesse o <a href="https://escola.edu.br">Portal do Aluno',
      '  para ver suas notas do bimestre.',
      '</p>',
    ],
    bugLine: 1,
    options: [
      { text: 'Acesse o <a href="https://escola.edu.br">Portal do Aluno</a>', correct: true },
      { text: 'Acesse o <a src="https://escola.edu.br">Portal do Aluno', correct: false },
      { text: 'Acesse o <link href="https://escola.edu.br">Portal do Aluno</link>', correct: false },
    ],
    explanation: 'Faltou fechar a tag </a>! Sem ela, todo o texto seguinte acaba virando parte do link.',
  },
  {
    id: 'bug3',
    title: 'Item de lista sem contêiner',
    lines: [
      '<h3>Linguagens Web:</h3>',
      '<div>',
      '  <li>HTML5 e CSS3</li>',
      '</div>',
    ],
    bugLine: 2,
    options: [
      { text: 'Envolver <li> dentro de <ul> ou <ol>', correct: true },
      { text: 'Trocar <li> por <list-item>', correct: false },
      { text: 'Colocar <li> dentro de <p>', correct: false },
    ],
    explanation: 'Elementos <li> (list item) devem sempre estar dentro de uma lista não ordenada <ul> ou ordenada <ol>.',
  },
  {
    id: 'bug4',
    title: 'Acessibilidade quebrada na imagem',
    lines: [
      '<figure>',
      '  <img src="logo-ionic.png" al="Logo do Ionic">',
      '  <figcaption>Framework Mobile</figcaption>',
      '</figure>',
    ],
    bugLine: 1,
    options: [
      { text: '<img src="logo-ionic.png" alt="Logo do Ionic">', correct: true },
      { text: '<img src="logo-ionic.png" text="Logo do Ionic">', correct: false },
      { text: '<img src="logo-ionic.png" desc="Logo do Ionic">', correct: false },
    ],
    explanation: 'O atributo correto para texto alternativo de acessibilidade é alt (estava escrito "al" por engano).',
  },
  {
    id: 'bug5',
    title: 'Botão sem fechamento',
    lines: [
      '<form>',
      '  <input type="text" placeholder="Seu nome">',
      '  <button type="submit">Enviar Dados',
      '</form>',
    ],
    bugLine: 2,
    options: [
      { text: '<button type="submit">Enviar Dados</button>', correct: true },
      { text: '<button type="submit" value="Enviar Dados" />', correct: false },
      { text: '<btn type="submit">Enviar Dados</btn>', correct: false },
    ],
    explanation: 'Diferente de <input>, a tag <button> não é auto-fechada e exige a tag de fechamento </button>.',
  },
];
