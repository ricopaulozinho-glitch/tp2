---
slug: /intro
sidebar_position: 1
title: Introdução
description: O que é o BiblioConsole, para quem serve e o que consegue fazer.
---

# Introdução

O **BiblioConsole** é uma aplicação de consola, escrita em Python, para gerir uma pequena biblioteca: o catálogo de livros, os utentes, os empréstimos, as devoluções e as multas por atraso.

:::tip Porquê a consola?
Sem interface gráfica nem servidor web, a aplicação arranca em milissegundos, corre em qualquer sistema com Python, é fácil de testar e não depende de nenhuma biblioteca externa.
:::

## O que consegue fazer

| Área | Funcionalidades |
|---|---|
| **Livros** | Adicionar, listar, editar, remover e pesquisar |
| **Utentes** | Registar, editar, suspender/reativar, remover e pesquisar |
| **Empréstimos** | Emprestar, devolver, listar ativos e em atraso |
| **Multas** | Cálculo automático na devolução (0,10 € por dia de atraso) |
| **Relatórios** | Resumo geral e livros mais emprestados |
| **Persistência** | Dados guardados num ficheiro JSON com gravação atómica |

## Como está organizado este site

- **[Instalação](/docs/instalacao)** e **[Demonstração](/docs/demo)**: para começar a usar.
- **[Guia de utilização](/docs/utilizacao/livros)**: cada parte do menu explicada.
- **[Desenvolvimento](/docs/desenvolvimento/arquitetura)**: arquitetura, modelo de dados, testes, Git e backlog Scrum.
- **[Referência](/docs/referencia/menu)**: menu completo, regras de negócio e histórico de versões.
- **[Perguntas frequentes](/docs/faq)**.

## Contexto do projeto

Este projeto foi desenvolvido na UC **Ambientes de Desenvolvimento Colaborativo** (ISE, Universidade do Algarve), com metodologia **Agile/Scrum** e controlo de versões em **Git**. O trabalho divide-se em três partes:

| Parte | Entrega | Onde |
|---|---|---|
| TP1 – Gestão do projeto | Backlog Scrum no Trello | [Backlog](/docs/desenvolvimento/backlog) |
| TP2 – Aplicação | Código Python, testes, wiki | [Repositório no GitHub](https://github.com/ricopaulozinho-glitch/tp2) |
| TP3 – Site | Este site, feito com Docusaurus | Está a ler |
