---
sidebar_position: 1
title: Gerir livros
description: Adicionar, listar, editar e remover livros do catálogo.
---

# Gerir livros

## Adicionar um livro (opção 1)

Preencha os campos pedidos:

```text
Opção: 1
Título: Os Maias
Autor: Eça de Queirós
ISBN: 9789722034524
Ano: 1888
Categoria: Romance
Exemplares: 2
  Livro adicionado com ID 1.
```

:::caution Regras de validação
- **Título**, **autor** e **ISBN** são obrigatórios.
- O **ISBN é único**: não pode haver dois livros com o mesmo.
- O número de **exemplares** tem de ser pelo menos 1.
- O **ano** tem de ser válido (maior que 0 e não posterior ao ano atual).
- Se deixar a categoria em branco, fica `Geral`.
:::

## Listar o catálogo (opção 2)

Mostra todos os livros por ordem alfabética de título, com o ID, o autor e os exemplares **disponíveis/total**.

## Editar um livro (opção 3)

Indique o ID do livro. Para cada campo (título, autor, categoria e exemplares), escreva o novo valor ou deixe em branco para manter o atual.

:::info
Não pode reduzir os exemplares para menos do que os que estão emprestados nesse momento.
:::

## Remover um livro (opção 4)

Indique o ID e confirme com `s`. A remoção só é possível se o livro **não tiver empréstimos ativos**.

:::danger Atenção
A remoção é definitiva e não há como a desfazer. Faça uma cópia de `dados/biblioteca.json` se tiver dúvidas.
:::

## Mensagens que pode ver

| Situação | Mensagem |
|---|---|
| ISBN repetido | `Já existe um livro com o ISBN ...` |
| Campos em falta | `Título, autor e ISBN são obrigatórios.` |
| Exemplares inválidos | `O número de exemplares deve ser pelo menos 1.` |
| Livro com empréstimos | `Não é possível remover: existem empréstimos ativos.` |
| ID inexistente | `Livro N não encontrado.` |
