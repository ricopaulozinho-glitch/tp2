---
sidebar_position: 4
title: Pesquisa
description: Como encontrar livros e utentes.
---

# Pesquisa

## Pesquisar livros (opção 5)

Escreva um texto e a aplicação procura em quatro campos ao mesmo tempo:

- título
- autor
- categoria
- ISBN

A pesquisa **não distingue maiúsculas de minúsculas** e aceita texto parcial.

| Pesquisa | Encontra |
|---|---|
| `maias` | Os Maias |
| `pessoa` | livros de Fernando Pessoa |
| `poesia` | todos os livros da categoria Poesia |
| `97897` | livros cujo ISBN contém `97897` |

### Só livros disponíveis

Depois do texto, a aplicação pergunta `Só disponíveis (s/n)`. Com `s`, só aparecem livros com pelo menos um exemplar livre, ideal para saber o que se pode emprestar agora.

:::tip
Para ver todos os livros, use a opção 2. Para ver só o que está livre de um autor, escreva o nome do autor e responda `s`.
:::

## Pesquisar utentes (opção 10)

Procura por parte do **nome** ou do **email**, também sem distinguir maiúsculas.

```text
Opção: 10
Pesquisar: silva
    1  Ana Silva                 ana@exemplo.pt
```
