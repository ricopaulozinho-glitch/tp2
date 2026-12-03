# Site do BiblioConsole (TP3)

Site feito com [Docusaurus](https://docusaurus.io) 3 que apresenta e documenta a aplicação.

**Endereço publicado:** https://ricopaulozinho-glitch.github.io/tp2/

## Desenvolver localmente

```bash
cd TP3_site
npm install
npm start          # abre http://localhost:3000/tp2/
```

## Compilar

```bash
npm run build      # gera a pasta build/
npm run serve      # testa a versão compilada
```

## O que tem

- **Página inicial** com terminal de exemplo, estatísticas e passos de instalação
- **Documentação** (`docs/`): instalação (com abas por sistema), demonstração, guia de utilização, desenvolvimento, referência e FAQ
- **Diagramas Mermaid** na arquitetura, modelo de dados, fluxo de Git e plano de sprints
- **Blog** (`blog/`) com o diário do projeto, autores e etiquetas
- **Página da equipa** (`src/pages/equipa.js`)
- **Pesquisa local** (plugin `@easyops-cn/docusaurus-search-local`)
- **Tema claro e escuro** com cores próprias (`src/css/custom.css`)

## Estrutura

```
TP3_site/
├── docs/                 # documentação (Markdown/MDX)
├── blog/                 # artigos do blog
├── src/
│   ├── components/       # Terminal, HomepageFeatures
│   ├── css/custom.css    # tema
│   └── pages/            # página inicial e equipa
├── static/img/           # logótipo, favicon, imagem de partilha
├── docusaurus.config.js  # configuração
└── sidebars.js           # barra lateral da documentação
```

## Publicação (GitHub Pages)

O workflow `.github/workflows/deploy-site.yml` compila o site e publica-o no ramo `gh-pages`
a cada *push* para `main` que altere `TP3_site/`. Nos pull requests só compila, para validar.

Para ativar: no GitHub, `Settings` → `Pages` → *Source*: **Deploy from a branch** →
ramo `gh-pages`, pasta `/ (root)`.

## Configuração a ter em conta

Em `docusaurus.config.js`: `url`, `baseUrl`, `organizationName` e `projectName` têm de
corresponder ao repositório. Se o repositório mudar de nome, altere `REPO` no topo do ficheiro.
