// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

const GITHUB_USER = 'ricopaulozinho-glitch';
const REPO = 'tp2';
const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO}`;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'BiblioConsole',
  tagline: 'Gestão de biblioteca simples, rápida e 100% na consola',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  // Publicação no GitHub Pages: https://<utilizador>.github.io/<repositório>/
  url: `https://${GITHUB_USER}.github.io`,
  baseUrl: `/${REPO}/`,
  organizationName: GITHUB_USER,
  projectName: REPO,
  trailingSlash: false,

  onBrokenLinks: 'throw',

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        language: ['en', 'pt'],
        indexBlog: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: true,
        searchBarShortcutHint: false,
      }),
    ],
  ],

  i18n: {
    defaultLocale: 'pt',
    locales: ['pt'],
  },

  headTags: [
    {
      tagName: 'meta',
      attributes: {name: 'author', content: 'Equipa BiblioConsole'},
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: `${REPO_URL}/tree/main/TP3_site/`,
          showLastUpdateTime: false,
        },
        blog: {
          showReadingTime: true,
          blogTitle: 'Diário do projeto',
          blogDescription: 'O que fomos aprendendo ao construir o BiblioConsole',
          blogSidebarTitle: 'Últimas publicações',
          editUrl: `${REPO_URL}/tree/main/TP3_site/`,
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/social-card.png',
      colorMode: {
        defaultMode: 'light',
        respectPrefersColorScheme: true,
      },
      announcementBar: {
        id: 'tp3',
        content:
          '📚 Projeto da UC Ambientes de Desenvolvimento Colaborativo · ISE, Universidade do Algarve',
        backgroundColor: '#1f4a3d',
        textColor: '#f6efe0',
        isCloseable: true,
      },
      navbar: {
        title: 'BiblioConsole',
        logo: {
          alt: 'Logótipo do BiblioConsole',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docsSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/docs/demo', label: 'Demonstração', position: 'left'},
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/equipa', label: 'Equipa', position: 'left'},
          {
            href: REPO_URL,
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Introdução', to: '/docs/intro'},
              {label: 'Instalação', to: '/docs/instalacao'},
              {label: 'Guia de utilização', to: '/docs/utilizacao/livros'},
              {label: 'Perguntas frequentes', to: '/docs/faq'},
            ],
          },
          {
            title: 'Desenvolvimento',
            items: [
              {label: 'Arquitetura', to: '/docs/desenvolvimento/arquitetura'},
              {label: 'Fluxo de Git', to: '/docs/desenvolvimento/fluxo-git'},
              {label: 'Backlog Scrum', to: '/docs/desenvolvimento/backlog'},
              {label: 'Roadmap', to: '/docs/desenvolvimento/roadmap'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'Blog', to: '/blog'},
              {label: 'Equipa', to: '/equipa'},
              {label: 'Repositório', href: REPO_URL},
              {label: 'Wiki', href: `${REPO_URL}/wiki`},
              {label: 'Issues', href: `${REPO_URL}/issues`},
            ],
          },
        ],
        copyright: `UC Ambientes de Desenvolvimento Colaborativo · ISE – Universidade do Algarve · ${new Date().getFullYear()}`,
      },
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      mermaid: {
        theme: {light: 'neutral', dark: 'dark'},
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'python', 'json', 'yaml', 'powershell'],
      },
    }),
};

export default config;
