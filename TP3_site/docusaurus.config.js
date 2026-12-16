// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'BiblioConsole',
  tagline: 'Sistema de Gestão de Biblioteca em Consola Python',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://ricopaulozinho-glitch.github.io',
  baseUrl: '/tp2/',

  organizationName: 'ricopaulozinho-glitch',
  projectName: 'tp2',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'pt',
    locales: ['pt'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/ricopaulozinho-glitch/tp2/tree/main/TP3_site/',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/ricopaulozinho-glitch/tp2/tree/main/TP3_site/',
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
      navbar: {
        title: 'BiblioConsole',
        logo: {
          alt: 'Logótipo BiblioConsole',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Documentação',
          },
          {to: '/blog', label: 'Novidades', position: 'left'},
          {to: '/equipa', label: 'Equipa', position: 'left'},
          {
            href: 'https://github.com/ricopaulozinho-glitch/tp2',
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
              {
                label: 'Introdução e Instalação',
                to: '/docs/intro',
              },
            ],
          },
          {
            title: 'Projeto',
            items: [
              {
                label: 'Repositório GitHub',
                href: 'https://github.com/ricopaulozinho-glitch/tp2',
              },
              {
                label: 'Wiki Técnica',
                href: 'https://github.com/ricopaulozinho-glitch/tp2/wiki',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} BiblioConsole — Ambientes de Desenvolvimento Colaborativo. Construído com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'bash', 'json'],
      },
    }),
};

export default config;
