---
sidebar_position: 5
title: Backlog Scrum
description: Como o projeto foi organizado com Scrum, épicos, user stories e sprints.
---

# Backlog Scrum

O projeto segue **Agile/Scrum**. O backlog do produto tem **57 user stories** distribuídas por **10 épicos**, e está num quadro do Trello. A versão completa, com critérios de aceitação, está em [`TP1_backlog/BACKLOG.md`](https://github.com/ricopaulozinho-glitch/tp2/blob/main/TP1_backlog/BACKLOG.md).

## Visão do produto

> Para **bibliotecários e pequenas bibliotecas** que precisam de **gerir livros, utentes e empréstimos**, o BiblioConsole é uma **aplicação de consola em Python** que permite registar, consultar, atualizar e remover dados e acompanhar empréstimos e devoluções.

## Papéis

| Papel Scrum | Pessoa |
|---|---|
| Scrum Master | Micael Gonçalves |
| Product Owner | Gabriel Parreira |
| Developer | Danny Cortez |

## Épicos

| ID | Épico | Exemplos |
|---|---|---|
| E1 | Livros (CRUD) | US01 Adicionar livro, US04 Editar livro |
| E2 | Utentes (CRUD) | US09 Registar utente, US14 Suspender |
| E3 | Empréstimos e devoluções | US16 Emprestar, US17 Devolver |
| E4 | Pesquisa | US23 Pesquisar livros |
| E5 | Reservas | US29 Reservar livro indisponível |
| E6 | Multas | US33 Calcular multa por atraso |
| E7 | Relatórios | US37 Livros mais emprestados |
| E8 | Persistência e backups | US42 Guardar dados, US44 Exportar CSV |
| E9 | Autenticação | US48 Iniciar sessão |
| E10 | Qualidade e DevOps | US50 Testes, US55 Site |

## Exemplo de user story

> **US16 – Emprestar um livro a um utente**
>
> Como bibliotecário, quero emprestar um livro a um utente para registar quem o tem.
>
> **Critérios de aceitação:** verifica disponibilidade, limite de empréstimos e suspensão; define a data de devolução a 14 dias.

## Sprints

```mermaid
gantt
    title Plano de sprints
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    section Planeamento
    Sprint 0 · Backlog e repositório      :done, s0, 2026-10-01, 2026-10-18
    section Aplicação
    Sprint 1 · CRUD e persistência        :done, s1, 2026-10-19, 2026-11-01
    Sprint 2 · Empréstimos e pesquisa     :done, s2, 2026-11-02, 2026-11-15
    Sprint 3 · Documentação (TP2)         :done, s3, 2026-11-16, 2026-11-22
    section Site
    Sprint 4 · Site Docusaurus (TP3)      :active, s4, 2026-11-23, 2026-12-20
```

## Estado atual

- **Concluídas:** 27 user stories (CRUD, empréstimos, pesquisa, multas, relatórios, persistência, testes e documentação).
- **Em curso:** US55, o site que está a ler.
- **Por fazer:** reservas, exportação para CSV, contas de utilizador, backups e outras. Ver o [roadmap](/docs/desenvolvimento/roadmap).
