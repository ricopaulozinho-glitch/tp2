/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    'intro',
    'instalacao',
    'demo',
    {
      type: 'category',
      label: 'Guia de utilização',
      collapsed: false,
      link: {type: 'generated-index', description: 'Como usar cada parte do BiblioConsole.'},
      items: [
        'utilizacao/livros',
        'utilizacao/utentes',
        'utilizacao/emprestimos',
        'utilizacao/pesquisa',
        'utilizacao/relatorios',
      ],
    },
    {
      type: 'category',
      label: 'Desenvolvimento',
      link: {type: 'generated-index', description: 'Para quem quer perceber ou contribuir para o código.'},
      items: [
        'desenvolvimento/arquitetura',
        'desenvolvimento/modelo-de-dados',
        'desenvolvimento/testes',
        'desenvolvimento/fluxo-git',
        'desenvolvimento/backlog',
        'desenvolvimento/roadmap',
      ],
    },
    {
      type: 'category',
      label: 'Referência',
      items: ['referencia/menu', 'referencia/regras-de-negocio', 'referencia/changelog'],
    },
    'faq',
  ],
};

export default sidebars;
