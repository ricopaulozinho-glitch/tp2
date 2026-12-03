"use strict";(self.webpackChunkt_p_3_site=self.webpackChunkt_p_3_site||[]).push([["8571"],{9051(e,s,o){o.r(s),o.d(s,{metadata:()=>a,default:()=>m,frontMatter:()=>n,contentTitle:()=>l,toc:()=>c,assets:()=>d});var a=JSON.parse('{"id":"demo","title":"Demonstra\xe7\xe3o","description":"Uma sess\xe3o real da aplica\xe7\xe3o, passo a passo.","source":"@site/docs/demo.mdx","sourceDirName":".","slug":"/demo","permalink":"/tp2/docs/demo","draft":false,"unlisted":false,"editUrl":"https://github.com/ricopaulozinho-glitch/tp2/tree/main/TP3_site/docs/demo.mdx","tags":[],"version":"current","sidebarPosition":3,"frontMatter":{"sidebar_position":3,"title":"Demonstra\xe7\xe3o","description":"Uma sess\xe3o real da aplica\xe7\xe3o, passo a passo."},"sidebar":"docsSidebar","previous":{"title":"Instala\xe7\xe3o","permalink":"/tp2/docs/instalacao"},"next":{"title":"Guia de utiliza\xe7\xe3o","permalink":"/tp2/docs/category/guia-de-utiliza\xe7\xe3o"}}'),i=o(4848),r=o(8453),t=o(1947);let n={sidebar_position:3,title:"Demonstra\xe7\xe3o",description:"Uma sess\xe3o real da aplica\xe7\xe3o, passo a passo."},l="Demonstra\xe7\xe3o",d={},c=[{value:"1. Menu principal",id:"1-menu-principal",level:2},{value:"2. Adicionar dois livros e listar o cat\xe1logo",id:"2-adicionar-dois-livros-e-listar-o-cat\xe1logo",level:2},{value:"3. Registar um utente e fazer um empr\xe9stimo",id:"3-registar-um-utente-e-fazer-um-empr\xe9stimo",level:2},{value:"4. Pesquisar apenas livros dispon\xedveis",id:"4-pesquisar-apenas-livros-dispon\xedveis",level:2},{value:"5. Resumo geral",id:"5-resumo-geral",level:2},{value:"6. Devolver com atraso",id:"6-devolver-com-atraso",level:2},{value:"Mensagens de erro",id:"mensagens-de-erro",level:2}];function p(e){let s={code:"code",h1:"h1",h2:"h2",header:"header",p:"p",strong:"strong",...(0,r.R)(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.header,{children:(0,i.jsx)(s.h1,{id:"demonstra\xe7\xe3o",children:"Demonstra\xe7\xe3o"})}),"\n",(0,i.jsxs)(s.p,{children:["Esta \xe9 uma sess\xe3o real do BiblioConsole. Os valores a seguir a ",(0,i.jsx)(s.code,{children:"Op\xe7\xe3o:"})," s\xe3o o que o utilizador escreve."]}),"\n",(0,i.jsx)(s.h2,{id:"1-menu-principal",children:"1. Menu principal"}),"\n",(0,i.jsx)(t.A,{title:"biblioconsole",children:`=== BiblioConsole ===
1) Livros: adicionar        6) Utentes: adicionar
2) Livros: listar           7) Utentes: listar
3) Livros: editar           8) Utentes: editar / suspender
4) Livros: remover          9) Utentes: remover
5) Livros: pesquisar       10) Utentes: pesquisar
11) Emprestar livro         12) Devolver livro
13) Empr\xe9stimos ativos      14) Empr\xe9stimos em atraso
15) Resumo e estat\xedsticas    0) Sair`}),"\n",(0,i.jsx)(s.h2,{id:"2-adicionar-dois-livros-e-listar-o-cat\xe1logo",children:"2. Adicionar dois livros e listar o cat\xe1logo"}),"\n",(0,i.jsx)(t.A,{title:"op\xe7\xf5es 1 e 2",children:`Op\xe7\xe3o: 1
T\xedtulo: Os Maias
Autor: E\xe7a de Queir\xf3s
ISBN: 9789722034524
Ano: 1888
Categoria: Romance
Exemplares: 2
Livro adicionado com ID 1.

Op\xe7\xe3o: 1
T\xedtulo: Mensagem
Autor: Fernando Pessoa
ISBN: 9789722040938
Ano: 1934
Categoria: Poesia
Exemplares: 1
Livro adicionado com ID 2.

Op\xe7\xe3o: 2
 ID  T\xedtulo                         Autor                Disp.
  2  Mensagem                       Fernando Pessoa       1/1
  1  Os Maias                       E\xe7a de Queir\xf3s        2/2`}),"\n",(0,i.jsxs)(s.p,{children:["A coluna ",(0,i.jsx)(s.strong,{children:"Disp."})," mostra ",(0,i.jsx)(s.code,{children:"dispon\xedveis/total"}),"."]}),"\n",(0,i.jsx)(s.h2,{id:"3-registar-um-utente-e-fazer-um-empr\xe9stimo",children:"3. Registar um utente e fazer um empr\xe9stimo"}),"\n",(0,i.jsx)(t.A,{title:"op\xe7\xf5es 6, 11 e 13",children:`Op\xe7\xe3o: 6
Nome: Ana Silva
Email: ana@exemplo.pt
Telefone: 912345678
Utente registado com ID 1.

Op\xe7\xe3o: 11
ID do livro: 1
ID do utente: 1
Empr\xe9stimo #1 registado. Devolver at\xe9 2026-12-17.

Op\xe7\xe3o: 13
#1   Os Maias                     Ana Silva            at\xe9 2026-12-17`}),"\n",(0,i.jsx)(s.h2,{id:"4-pesquisar-apenas-livros-dispon\xedveis",children:"4. Pesquisar apenas livros dispon\xedveis"}),"\n",(0,i.jsx)(t.A,{title:"op\xe7\xe3o 5",children:`Op\xe7\xe3o: 5
Pesquisar: maias
S\xf3 dispon\xedveis (s/n): n
 ID  T\xedtulo                         Autor                Disp.
  1  Os Maias                       E\xe7a de Queir\xf3s        1/2`}),"\n",(0,i.jsxs)(s.p,{children:["Repare que ",(0,i.jsx)(s.strong,{children:"Os Maias"})," passou de ",(0,i.jsx)(s.code,{children:"2/2"})," para ",(0,i.jsx)(s.code,{children:"1/2"}),": um exemplar est\xe1 emprestado."]}),"\n",(0,i.jsx)(s.h2,{id:"5-resumo-geral",children:"5. Resumo geral"}),"\n",(0,i.jsx)(t.A,{title:"op\xe7\xe3o 15",children:`Op\xe7\xe3o: 15
Livros: 2 (3 exemplares) | Utentes: 1
Empr\xe9stimos ativos: 1 | Em atraso: 0
Mais emprestados:
  1x Os Maias`}),"\n",(0,i.jsx)(s.h2,{id:"6-devolver-com-atraso",children:"6. Devolver com atraso"}),"\n",(0,i.jsx)(s.p,{children:"Se o livro for devolvido depois da data prevista, a multa aparece logo:"}),"\n",(0,i.jsx)(t.A,{title:"op\xe7\xe3o 12 (20 dias depois do empr\xe9stimo)",children:`Op\xe7\xe3o: 12
ID do empr\xe9stimo: 1
Devolu\xe7\xe3o registada. Multa: 0.60 \u{20AC}.`}),"\n",(0,i.jsxs)(s.p,{children:[":::note Como se calcula\nO prazo \xe9 de 14 dias. Com 20 dias de empr\xe9stimo h\xe1 ",(0,i.jsx)(s.strong,{children:"6 dias de atraso"}),", e 6 \xd7 0,10 \u20AC = ",(0,i.jsx)(s.strong,{children:"0,60 \u20AC"}),".\n:::"]}),"\n",(0,i.jsx)(s.h2,{id:"mensagens-de-erro",children:"Mensagens de erro"}),"\n",(0,i.jsx)(s.p,{children:"A aplica\xe7\xe3o nunca mostra erros t\xe9cnicos: avisa com uma mensagem clara e volta ao menu."}),"\n",(0,i.jsx)(t.A,{title:"exemplos de erros",children:`Op\xe7\xe3o: 11
ID do livro: 2
ID do utente: 99
Erro: Utente 99 n\xe3o encontrado.

Op\xe7\xe3o: 4
ID do livro: 1
Confirmar remo\xe7\xe3o (s/n): s
Erro: N\xe3o \xe9 poss\xedvel remover: existem empr\xe9stimos ativos.`})]})}function m(e={}){let{wrapper:s}={...(0,r.R)(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(p,{...e})}):p(e)}},1947(e,s,o){o.d(s,{A:()=>r});var a=o(4848);let i="dot_ZeWi";function r({title:e="biblioconsole",children:s}){return(0,a.jsxs)("div",{className:"window_V8g9",role:"figure","aria-label":`Terminal: ${e}`,children:[(0,a.jsxs)("div",{className:"bar_DNbk",children:[(0,a.jsx)("span",{className:i,style:{background:"#ff5f57"}}),(0,a.jsx)("span",{className:i,style:{background:"#febc2e"}}),(0,a.jsx)("span",{className:i,style:{background:"#28c840"}}),(0,a.jsx)("span",{className:"title_QNlg",children:e})]}),(0,a.jsx)("pre",{className:"body_I3Iz",children:(0,a.jsx)("code",{children:s})})]})}},8453(e,s,o){o.d(s,{R:()=>t,x:()=>n});var a=o(6540);let i={},r=a.createContext(i);function t(e){let s=a.useContext(r);return a.useMemo(function(){return"function"==typeof e?e(s):{...s,...e}},[s,e])}function n(e){let s;return s=e.disableParentContext?"function"==typeof e.components?e.components(i):e.components||i:t(e.components),a.createElement(r.Provider,{value:s},e.children)}}}]);