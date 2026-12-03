---
sidebar_position: 1
title: Arquitetura
description: Camadas, módulos e fluxo de uma operação no BiblioConsole.
---

# Arquitetura

A aplicação tem **três camadas**, com dependências num só sentido: a interface fala com os serviços, e os serviços falam com o repositório.

```mermaid
flowchart LR
    CLI["cli.py<br/>menus e leitura de dados"] --> SRV["services.py<br/>regras de negócio"]
    SRV --> REP["repository.py<br/>gravar e carregar JSON"]
    SRV --> MOD["models.py<br/>Livro, Utente, Emprestimo"]
    REP --> MOD
    REP --> FILE[("dados/biblioteca.json")]
```

| Módulo | Responsabilidade |
|---|---|
| `models.py` | Dataclasses `Livro`, `Utente` e `Emprestimo`, e as constantes (prazo, limite, multa) |
| `repository.py` | Classe `Repositorio`: carrega e grava os dados em JSON, e gera os identificadores |
| `services.py` | Classe `Biblioteca`: todas as regras de negócio e a exceção `ErroBiblioteca` |
| `cli.py` | Menus, leitura do teclado e apresentação dos resultados |
| `__main__.py` | Permite arrancar com `python -m biblioteca` |

## Porquê esta separação?

:::tip Ideia principal
A interface **não contém regras de negócio**. Por isso, toda a lógica pode ser testada com `pytest` sem simular o teclado, e a consola podia ser trocada por outra interface sem mexer nas regras.
:::

## Exemplo: o que acontece ao emprestar um livro

```mermaid
sequenceDiagram
    actor U as Bibliotecário
    participant C as cli.py
    participant B as Biblioteca
    participant R as Repositorio
    U->>C: opção 11 (livro 1, utente 1)
    C->>B: emprestar(1, 1)
    B->>B: validar utente, exemplares, limite
    B->>R: guardar()
    R-->>B: ficheiro JSON atualizado
    B-->>C: Emprestimo #1
    C-->>U: Empréstimo #1 registado
```

Se alguma validação falhar, a `Biblioteca` lança um `ErroBiblioteca`. A interface apanha-o e mostra só a mensagem, sem ecrãs de erro técnicos.

## Persistência atómica

Ao gravar, o `Repositorio` escreve primeiro para um ficheiro temporário e só depois o troca pelo ficheiro final:

```python title="repository.py"
fd, tmp = tempfile.mkstemp(dir=self.caminho.parent, suffix=".tmp")
with os.fdopen(fd, "w", encoding="utf-8") as f:
    json.dump(dados, f, ensure_ascii=False, indent=2)
# highlight-next-line
os.replace(tmp, self.caminho)
```

Assim, se o programa for interrompido a meio de uma gravação, o ficheiro original continua intacto.

## Usar como biblioteca Python

Como a lógica está separada da consola, pode usar a classe `Biblioteca` em qualquer script. Sem argumentos, os dados ficam só em memória:

```python
from biblioteca.services import Biblioteca

bib = Biblioteca()
livro = bib.adicionar_livro("Mensagem", "Fernando Pessoa", "222", 1934, "Poesia")
utente = bib.adicionar_utente("Ana", "ana@exemplo.pt")
emprestimo = bib.emprestar(livro.id, utente.id)
print(emprestimo.data_prevista)
```
