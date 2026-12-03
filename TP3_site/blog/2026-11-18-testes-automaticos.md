---
slug: testes-automaticos
title: 22 testes para dormir descansado
authors: [danny, micael]
tags: [testes, python]
---

Com 22 testes `pytest` a cobrir as regras de negócio, passámos a poder mudar o código sem medo de estragar o que já funcionava.

{/* truncate */}

## O truque das datas

Testar multas por atraso sem esperar semanas? Os métodos `emprestar` e `devolver` aceitam a data como argumento:

```python
inicio = date.today() - timedelta(days=20)
emp = bib.emprestar(1, 1, hoje=inicio)
assert bib.devolver(emp.id).multa == pytest.approx(0.60)
```

## Integração contínua

O GitHub Actions corre os testes em cada *push* e em cada *pull request*. Se algum falhar, o PR não deve ser aceite.

## O que ficou de fora

Ainda não testamos a interface de consola. Está no [roadmap](/docs/desenvolvimento/roadmap) como possível melhoria.
