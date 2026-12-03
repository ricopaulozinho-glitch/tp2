---
sidebar_position: 2
title: Modelo de dados
description: As três entidades, os seus campos e o formato do ficheiro JSON.
---

# Modelo de dados

```mermaid
erDiagram
    UTENTE ||--o{ EMPRESTIMO : faz
    LIVRO ||--o{ EMPRESTIMO : "é emprestado em"
    LIVRO {
        int id PK
        string titulo
        string autor
        string isbn UK
        int ano
        string categoria
        int exemplares
        int emprestados
    }
    UTENTE {
        int id PK
        string nome
        string email UK
        string telefone
        bool suspenso
    }
    EMPRESTIMO {
        int id PK
        int livro_id FK
        int utente_id FK
        string data_emprestimo
        string data_prevista
        string data_devolucao
        float multa
    }
```

## Entidades

### Livro

| Campo | Tipo | Notas |
|---|---|---|
| `id` | inteiro | Gerado automaticamente |
| `titulo`, `autor` | texto | Obrigatórios |
| `isbn` | texto | **Único** no catálogo |
| `ano` | inteiro | Ano de publicação |
| `categoria` | texto | Por omissão `Geral` |
| `exemplares` | inteiro | Total de exemplares, no mínimo 1 |
| `emprestados` | inteiro | Quantos estão emprestados agora |

O número de **disponíveis** não é guardado: calcula-se como `exemplares - emprestados`.

### Utente

| Campo | Tipo | Notas |
|---|---|---|
| `id` | inteiro | Gerado automaticamente |
| `nome` | texto | Obrigatório |
| `email` | texto | **Único**, guardado em minúsculas |
| `telefone` | texto | Opcional |
| `suspenso` | booleano | Se `true`, não pode pedir livros |

### Empréstimo

| Campo | Tipo | Notas |
|---|---|---|
| `livro_id`, `utente_id` | inteiros | Ligam às outras entidades |
| `data_emprestimo` | texto ISO | `AAAA-MM-DD` |
| `data_prevista` | texto ISO | Data de emprestimo + 14 dias |
| `data_devolucao` | texto ISO ou `null` | `null` enquanto estiver ativo |
| `multa` | decimal | Calculada na devolução |

## Ficheiro `biblioteca.json`

```json title="dados/biblioteca.json"
{
  "livros": [
    {
      "id": 1,
      "titulo": "Os Maias",
      "autor": "Eça de Queirós",
      "isbn": "9789722034524",
      "ano": 1888,
      "categoria": "Romance",
      "exemplares": 2,
      "emprestados": 1
    }
  ],
  "utentes": [
    {
      "id": 1,
      "nome": "Ana Silva",
      "email": "ana@exemplo.pt",
      "telefone": "912345678",
      "suspenso": false
    }
  ],
  "emprestimos": [
    {
      "id": 1,
      "livro_id": 1,
      "utente_id": 1,
      "data_emprestimo": "2026-12-03",
      "data_prevista": "2026-12-17",
      "data_devolucao": null,
      "multa": 0.0
    }
  ],
  "proximo_id": { "livro": 2, "utente": 2, "emprestimo": 2 }
}
```

O campo `proximo_id` guarda o contador de cada tipo, para que um identificador nunca seja reutilizado, mesmo depois de apagar registos.
