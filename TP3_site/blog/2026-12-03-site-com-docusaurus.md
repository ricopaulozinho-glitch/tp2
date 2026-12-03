---
slug: site-com-docusaurus
title: Construir o site com Docusaurus
authors: [equipa]
tags: [docusaurus]
---

O último passo do projeto foi criar este site com o [Docusaurus](https://docusaurus.io), para apresentar a aplicação e a documentação.

{/* truncate */}

## O que usámos

- **Docs** com barra lateral, abas por sistema operativo e diagramas Mermaid.
- **Blog** para contar o percurso do projeto.
- **Pesquisa** local, sem serviços externos.
- **Tema** claro e escuro, com cores próprias.
- **Deploy automático** para o GitHub Pages com GitHub Actions.

## Diagramas em texto

Os diagramas da [arquitetura](/docs/desenvolvimento/arquitetura) e do [fluxo de Git](/docs/desenvolvimento/fluxo-git) são escritos em Mermaid dentro do próprio Markdown, por isso ficam versionados no Git como qualquer outro ficheiro.

## Publicar

Cada *push* para `main` que altere a pasta `TP3_site` compila o site e publica-o no ramo `gh-pages`.
