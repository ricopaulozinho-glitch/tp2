---
sidebar_position: 2
title: Gerir utentes
description: Registar, editar, suspender e remover utentes.
---

# Gerir utentes

## Registar (opção 6)

```text
Opção: 6
Nome: Ana Silva
Email: ana@exemplo.pt
Telefone: 912345678
  Utente registado com ID 1.
```

- O **nome** é obrigatório.
- O **email** tem de ser válido e **único**. É guardado em minúsculas, por isso `ANA@exemplo.pt` e `ana@exemplo.pt` são o mesmo.
- O telefone é opcional.

## Listar e pesquisar

| Opção | Ação |
|---|---|
| 7 | Listar utentes por ordem alfabética do nome |
| 10 | Pesquisar por parte do nome ou do email |

Um utente suspenso aparece com a marca `[SUSPENSO]`.

## Editar (opção 8)

Depois de indicar o ID, escolha o que alterar:

| Letra | Efeito |
|---|---|
| `n` | Alterar o nome |
| `e` | Alterar o email |
| `s` | Suspender ou reativar |

## Suspender um utente

Um utente **suspenso** não pode pedir livros emprestados. Serve para aplicar uma sanção sem apagar o historial. Use a opção `8` e a letra `s` para suspender, e repita para reativar.

## Remover (opção 9)

Pede confirmação. Não é possível remover um utente que tenha **empréstimos ativos**.
