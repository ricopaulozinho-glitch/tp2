---
sidebar_position: 2
title: Regras de negócio
description: Todas as regras e validações aplicadas pela aplicação.
---

# Regras de negócio

## Parâmetros

| Parâmetro | Valor | Onde está definido |
|---|---|---|
| Prazo de empréstimo | 14 dias | `models.py` |
| Limite de empréstimos por utente | 3 | `models.py` |
| Multa por dia de atraso | 0,10 € | `models.py` |
| Ficheiro de dados | `dados/biblioteca.json` | `repository.py` |

## Livros

1. Título, autor e ISBN são obrigatórios.
2. O ISBN é único.
3. O número de exemplares é no mínimo 1.
4. O ano de publicação não pode ser posterior ao ano atual.
5. Não se pode reduzir os exemplares abaixo dos que estão emprestados.
6. Não se pode remover um livro com empréstimos ativos.

## Utentes

1. O nome é obrigatório.
2. O email tem de ter formato válido e é único (sem distinguir maiúsculas).
3. Um utente suspenso não pode pedir livros.
4. Não se pode remover um utente com empréstimos ativos.

## Empréstimos

1. O livro precisa de ter pelo menos um exemplar disponível.
2. Um utente não pode ter mais de 3 empréstimos ativos.
3. Um utente não pode ter o mesmo livro emprestado duas vezes.
4. A data prevista de devolução é a data do empréstimo mais 14 dias.
5. Um empréstimo só pode ser devolvido uma vez.

## Multas

- Só há multa se a devolução for depois da data prevista.
- Valor = `dias de atraso × 0,10 €`, arredondado a 2 casas decimais.
- A multa é guardada no empréstimo no momento da devolução.
