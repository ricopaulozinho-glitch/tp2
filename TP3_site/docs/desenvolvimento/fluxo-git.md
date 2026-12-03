---
sidebar_position: 4
title: Fluxo de Git
description: Ramos, commits, pull requests e issues usados pela equipa.
---

# Fluxo de Git

A equipa trabalha com ramos curtos e *pull requests* revistos por um colega. Cada ramo corresponde a **uma user story**.

## Ramos

| Ramo | Finalidade |
|---|---|
| `main` | Versão estável, só recebe merges de `develop` no fim de cada sprint |
| `develop` | Integração do trabalho da equipa |
| `feature/US##-descricao` | Uma user story (ex.: `feature/US16-emprestar-livro`) |
| `fix/descricao` | Correção de erros |
| `docs/descricao` | Documentação |

```mermaid
gitGraph
    commit id: "início"
    branch develop
    checkout develop
    commit id: "estrutura"
    branch "feature/US01"
    checkout "feature/US01"
    commit id: "adicionar livro"
    commit id: "testes"
    checkout develop
    merge "feature/US01"
    branch "feature/US16"
    checkout "feature/US16"
    commit id: "emprestar"
    checkout develop
    merge "feature/US16"
    checkout main
    merge develop tag: "v1.0.0"
```

## Passo a passo para uma user story

```bash
git checkout develop
git pull origin develop
git checkout -b feature/US16-emprestar-livro

# ... programar e testar (python -m pytest) ...

git add .
git commit -m "feat(US16): validar limite de empréstimos por utente"
git push -u origin feature/US16-emprestar-livro
```

Depois, no GitHub:

1. Abrir um **pull request** de `feature/US16-emprestar-livro` para `develop`.
2. Associar a *issue* da user story (por exemplo, `Closes #13`).
3. Pedir revisão a um colega.
4. Depois de aprovado e com os testes a verde, fazer *merge* e apagar o ramo.

## Convenção de commits

`tipo(US##): descrição curta no imperativo`

| Tipo | Quando usar |
|---|---|
| `feat` | Nova funcionalidade |
| `fix` | Correção de um erro |
| `docs` | Documentação |
| `test` | Testes |
| `refactor` | Melhorar o código sem mudar o comportamento |
| `chore` | Tarefas de manutenção |

## Regras da equipa

- [x] Ninguém faz *push* direto para `main` ou `develop`.
- [x] Todo o merge passa por pull request com pelo menos 1 revisão.
- [x] Os testes têm de passar antes do merge.
- [x] Cada issue do GitHub corresponde a uma user story do backlog.
- [x] O ramo `feature/*` é apagado depois do merge.

## Cheat-sheet

| Objetivo | Comando |
|---|---|
| Ver o estado | `git status` |
| Ver o histórico | `git log --oneline --graph --all` |
| Atualizar o ramo | `git pull --rebase origin develop` |
| Desfazer alterações num ficheiro | `git restore <ficheiro>` |
| Guardar trabalho temporário | `git stash` e `git stash pop` |
| Resolver um conflito | editar o ficheiro, `git add`, `git commit` |
