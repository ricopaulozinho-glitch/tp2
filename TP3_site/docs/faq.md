---
sidebar_position: 10
title: Perguntas frequentes
description: Respostas às dúvidas mais comuns sobre o BiblioConsole.
---

# Perguntas frequentes

<details>
<summary>Onde ficam guardados os meus dados?</summary>

No ficheiro `dados/biblioteca.json`, dentro da pasta onde executou a aplicação. É um ficheiro de texto que pode abrir e copiar à vontade.

</details>

<details>
<summary>Como começo com uma biblioteca vazia?</summary>

Feche a aplicação e apague o ficheiro `dados/biblioteca.json`. Na próxima execução começa tudo do zero.

</details>

<details>
<summary>Porque é que não consigo emprestar um livro?</summary>

A aplicação diz o motivo. Os mais comuns são: o utente está suspenso, já tem 3 livros emprestados, já tem esse livro, ou não há exemplares disponíveis. Veja [Empréstimos e multas](/docs/utilizacao/emprestimos).

</details>

<details>
<summary>Como se calcula a multa?</summary>

0,10 € por cada dia depois da data prevista de devolução. Com 6 dias de atraso, a multa é 0,60 €.

</details>

<details>
<summary>Posso usar a aplicação sem o Python 3.10?</summary>

Não. O código usa funcionalidades que só existem a partir do Python 3.10.

</details>

<details>
<summary>A aplicação tem interface gráfica ou web?</summary>

Não, funciona apenas na consola de texto. É uma decisão do projeto: mais simples de testar e de instalar.

</details>

<details>
<summary>Como posso contribuir?</summary>

Veja o [fluxo de Git](/docs/desenvolvimento/fluxo-git): crie um ramo `feature/...`, faça commits e abra um pull request para `develop`.

</details>
