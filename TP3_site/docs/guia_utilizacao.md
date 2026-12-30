---
sidebar_position: 2
title: Guia de Utilização
---

# Guia de Utilização na Consola 🖥️

Ao iniciar o **BiblioConsole**, é apresentado um menu numerado no terminal.

## Menu Principal

```text
=== BiblioConsole ===
 1) Livros: adicionar        6) Utentes: adicionar
 2) Livros: listar           7) Utentes: listar
 3) Livros: editar           8) Utentes: editar / suspender
 4) Livros: remover          9) Utentes: remover
 5) Livros: pesquisar       10) Utentes: pesquisar
11) Emprestar livro         12) Devolver livro
13) Empréstimos ativos      14) Empréstimos em atraso
15) Resumo e estatísticas    0) Sair
```

## Regras de Negócio

- **Limite de empréstimos:** cada utente pode ter até **3 livros** em simultâneo.
- **Prazo de devolução:** **14 dias**.
- **Multa por atraso:** **0,10 € por dia** de atraso, calculada na devolução.

:::info Sair
Escreve `0` no menu principal para terminar a aplicação.
:::
## Exemplos de utilização

### Adicionar e listar livros

![Adicionar e listar livros na consola](/img/consola-livros.png)

### Registar utente e emprestar um livro

![Registar utente e emprestar um livro](/img/consola-emprestimo.png)

:::tip Dica
Utiliza sempre os números indicados no menu principal para navegar entre as opções de gestão de livros e utilizadores.
:::

### Devolver um livro em atraso (multa)

![Devolução com multa por atraso](/img/consola-multa.png)

## Boas Práticas de Utilização
- Confirma sempre o identificador (ID) do livro ou do utente antes de registar um empréstimo ou devolução.
- Evita fechar a janela da consola diretamente no botão de fechar; usa sempre a opção `0` do menu principal.

## Dicas de Pesquisa
Na pesquisa de livros ou utentes, podes introduzir apenas parte do título ou do nome para obter resultados aproximados.
