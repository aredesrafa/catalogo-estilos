# Catálogo de estilos de design

Página única, em português, que explica 54 estilos de design (origem, elementos, quando usar, cuidado, fontes) e refaz o mesmo anúncio de uma rádio fictícia, a Oitava 105.8, uma vez em cada estilo. Aos poucos, o pôster de cada estilo vira um **board** de interface que funciona: player, dashboard, contato, website e admin. Veja `ESTADO.md` para saber quais já viraram.

O leitor é um Product Designer sênior. O que se julga aqui é a qualidade visual e a experiência de uso, não só o código passar.

## Comandos
- `npm ci`: instala. Node 22.22.2 ou mais novo. Não precisa de mais nada no sistema.
- `npm run teste`: monta a página e roda os testes. Precisa terminar sem `FALHOU`.
- `npm run montar`: só gera `pagina/`.
- `npm run ver`: abre `pagina/` em `http://localhost:4173`. É o jeito certo de julgar o visual, se houver navegador.
- `npm run foto -- <slug> <390|1200> saida/x.png [player|dash|contato|admin|site]`: desenha um board sem navegador, por aproximação.
- `npm run foto-pagina -- <slug> <largura> saida/x.png`: idem, para a página do estilo.
- `npm run pranchas -- <slug...>`: folha com os pôsteres, em `saida/pranchas/`.
- `npm run letra -- "Nome" 400 700`: baixa uma fonte do Google Fonts (pede internet).

## Onde fica cada coisa
- `textos/t1.js` a `t5.js`: verbete de cada estilo. `textos/fundo/<slug>.js`: aprofundamento de quem tem board. `textos/pares.js`: comparações.
- `pranchas/c1.js` a `c5.js`: o pôster de cada estilo, em SVG.
- `boards/<slug>/`: `board.js` (marcação), `estilo.css` (pele), `reage.js` (interação própria), `teste.js`, `CREDITOS.txt` e imagens.
- `herois/<slug>.*`: imagem do hero. `rascunhos/<slug>.md`: direção dessa imagem.
- `fonte/`: página, scripts, fontes e etapas ilustradas (`passos/`). `fonte/board.js` é a interação comum a todos os boards.
- `cenas/`: geradores das imagens em 3D e das texturas (Python; `cenas/requirements.txt`). Só para refazer imagem.
- `pesquisa/`: fatos e fontes por estilo, com o que ficou incerto.
- `pagina/` e `saida/` são gerados. Nunca edite nem versione.

## Regras
1. **Antes de criar ou refazer um board, leia `GUIA-BOARDS.md` inteiro.** A pesquisa de referências é obrigatória e vem antes do desenho.
2. O estilo é a matéria da interface, não a cor dos cartões. Se a pele de um board serve em outro sem mexer na marcação, está raso.
3. Não mude os `id` dos campos nem os `data-*` que `fonte/board.js` usa, e mantenha as cinco peças.
4. Texto em português do Brasil, direto, sem travessão. Fato só entra com fonte lida; o que é incerto se diz.
5. A imagem do hero é feita por quem faz o board: foto livre, recriação em 3D ou ilustração, conforme a tabela do guia. Não dependa de outra pessoa nem do computador dela para gerar imagem.
6. Nada de marca, personagem ou obra reconhecível. Código, imagem ou fonte de terceiros só com licença que permita, e com crédito em `CREDITOS.txt` e `LICENCAS.md`.
7. Dependência nova só com motivo no pull request.
8. Aurora UI, Bento UI, Neo-Skeuomorphism e Data-driven Aesthetic foram retirados a pedido. Não volte com eles.

## Como propor uma mudança
1. Atualize a `main` e veja os pull requests abertos: um estilo com pull request aberto está ocupado.
2. Trabalhe num ramo, `estilo/<slug>` ou `melhoria/<assunto>`. Nunca envie direto para a `main` nem faça merge: quem decide é o dono do projeto.
3. Um estilo por pull request, ou um assunto. Fique nas pastas do estilo; se precisar mexer em `fonte/board.js`, `fonte/app.js` ou `boards/base.*`, faça num pull request separado, porque afeta todos.
4. Rode `npm run teste`.
5. No pull request, em português: o que muda para quem vê, imagens em 390 e 1200 px, referências com link e licença, e o que não deu para conferir.

Este repositório é a única fonte do catálogo. Ele e a página são públicos: https://aredesrafa.github.io/catalogo-estilos/. Cada merge na `main` testa e publica a página sozinho, pelo GitHub Pages. Por isso nada entra na `main` sem o dono do projeto aprovar, e nada de dado pessoal, segredo ou material sem licença no repositório.

Board novo só quando o dono do projeto pedir. Não há fila nem agenda.

## Code Review Rules
- Aponte quebra em 390 px, texto cortado, contraste ilegível, interação que não responde e imagem que falta.
- Aponte conteúdo de terceiros sem licença ou crédito, e fato sem fonte.
- Não sugira trocar o efeito visual por um componente genérico em nome de acessibilidade; sugira como manter os dois.
