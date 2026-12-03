---
sidebar_position: 3
title: Empréstimos e multas
description: Como emprestar, devolver e como se calculam as multas.
---

# Empréstimos e multas

## Regras

| Parâmetro | Valor |
|---|---|
| Prazo de empréstimo | 14 dias |
| Limite por utente | 3 livros em simultâneo |
| Multa por atraso | 0,10 € por dia |

## Emprestar (opção 11)

Indique o ID do livro e o ID do utente. O empréstimo é recusado se:

1. o utente estiver **suspenso**;
2. não houver **exemplares disponíveis**;
3. o utente já tiver **3 empréstimos ativos**;
4. o utente já tiver **esse mesmo livro** emprestado.

Se tudo estiver certo, a aplicação mostra a data limite de devolução.

```mermaid
flowchart TD
    A[Pedido de empréstimo] --> B{Utente suspenso?}
    B -- Sim --> X[Erro: o utente está suspenso]
    B -- Não --> C{Há exemplares disponíveis?}
    C -- Não --> Y[Erro: sem exemplares]
    C -- Sim --> D{Já tem 3 empréstimos?}
    D -- Sim --> Z[Erro: limite atingido]
    D -- Não --> E{Já tem este livro?}
    E -- Sim --> W[Erro: livro repetido]
    E -- Não --> F[Empréstimo registado, prazo de 14 dias]
```

## Devolver (opção 12)

Indique o ID do **empréstimo** (não o do livro). Os IDs vêm da lista de empréstimos ativos (opção 13). A devolução:

1. regista a data de devolução;
2. liberta o exemplar;
3. calcula a multa, se houver atraso.

### Cálculo da multa

```python
multa = dias_de_atraso * 0.10
```

| Dias de empréstimo | Dias de atraso | Multa |
|---|---|---|
| 10 | 0 | 0,00 € |
| 14 | 0 | 0,00 € |
| 20 | 6 | 0,60 € |
| 30 | 16 | 1,60 € |

## Consultar empréstimos

- **Opção 13**: empréstimos ativos, por data de devolução.
- **Opção 14**: só os que estão **em atraso**, com o número de dias.

```text
Opção: 14
  #3   Mensagem          Rui Costa        até 2026-11-20  ATRASO 13d
```
