---
slug: crud-e-regras-de-negocio
title: Do CRUD às regras de negócio
authors: [danny]
tags: [python]
---

A primeira parte da aplicação foi o CRUD de livros e utentes. A segunda, mais interessante, foram as **regras de negócio**: o que pode ou não acontecer num empréstimo.

{/* truncate */}

## Separar a interface das regras

Decidimos desde o início que o ficheiro `cli.py` só trata do teclado e do ecrã. Todas as regras vivem em `services.py`, na classe `Biblioteca`:

```python title="services.py"
def emprestar(self, livro_id, utente_id, hoje=None):
    livro = self.obter_livro(livro_id)
    utente = self.obter_utente(utente_id)
    if utente.suspenso:
        raise ErroBiblioteca("O utente está suspenso.")
    if livro.disponiveis < 1:
        raise ErroBiblioteca("Não há exemplares disponíveis.")
    ...
```

## Erros que ensinam

Em vez de deixar o Python mostrar uma mensagem técnica, lançamos um `ErroBiblioteca` com um texto claro. A consola apanha-o e mostra apenas a mensagem.

## Gravar sem medo

Para não corromper o ficheiro de dados, a gravação é feita em duas etapas: primeiro para um ficheiro temporário e depois uma troca atómica. Veja os detalhes na [arquitetura](/docs/desenvolvimento/arquitetura).
