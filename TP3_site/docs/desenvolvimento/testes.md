---
sidebar_position: 3
title: Testes
description: Como correr os testes automáticos e o que cobrem.
---

# Testes

Os testes usam o [`pytest`](https://docs.pytest.org) e estão em `TP2_app/tests/test_biblioteca.py`.

```bash
cd TP2_app
pip install -r requirements-dev.txt
python -m pytest
```

Resultado esperado:

```text
22 passed
```

## O que está coberto

| Área | O que se verifica |
|---|---|
| **Livros** | ISBN duplicado, dados inválidos, ordenação, edição, remoção, remoção bloqueada com empréstimos |
| **Utentes** | Email inválido e duplicado, remoção bloqueada, suspensão impede empréstimos |
| **Empréstimos** | Emprestar e devolver, sem exemplares, mesmo livro duas vezes, limite de 3, devolução repetida |
| **Multas** | Devolução com atraso (6 dias = 0,60 €) e no prazo (0 €) |
| **Atrasos** | Só aparecem os empréstimos ativos fora do prazo |
| **Pesquisa** | Sem distinguir maiúsculas, filtro de disponíveis, pesquisa de utentes |
| **Relatórios** | Resumo geral e ranking de livros |
| **Persistência** | Gravar, voltar a carregar e continuar a numerar corretamente |

## Como são escritos

Os testes usam uma `fixture` que cria uma biblioteca em memória com dois livros e dois utentes:

```python title="tests/test_biblioteca.py"
@pytest.fixture
def bib():
    b = Biblioteca()
    b.adicionar_livro("Os Maias", "Eça de Queirós", "111", 1888, "Romance", 2)
    b.adicionar_livro("Mensagem", "Fernando Pessoa", "222", 1934, "Poesia", 1)
    b.adicionar_utente("Ana Silva", "ana@ex.pt")
    b.adicionar_utente("Rui Costa", "rui@ex.pt")
    return b
```

Para testar atrasos sem esperar dias, os métodos aceitam a data como argumento:

```python
def test_devolucao_com_atraso_calcula_multa(bib):
    inicio = date.today() - timedelta(days=20)
    emp = bib.emprestar(1, 1, hoje=inicio)
    emp = bib.devolver(emp.id)
    assert emp.multa == pytest.approx(0.60)
```

## Integração contínua

O repositório tem um workflow do GitHub Actions que corre `pytest` em cada *push* e em cada *pull request*. Um PR com testes a falhar não deve ser integrado.

:::tip Boa prática
Antes de abrir um pull request, corra os testes localmente. Um commit só deve entrar em `develop` com o `pytest` a verde.
:::
