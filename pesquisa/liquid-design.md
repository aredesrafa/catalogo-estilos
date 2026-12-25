# Liquid Design
Pesquisa anterior ao desenho (25/12/2026). Não há origem única do rótulo visual; não confundir com liquid layout. A regra do board é que a gota deforma a matéria, nunca o texto.
- [Codrops, Creative Gooey Effects (Lucas Bebber, 2015)](https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/): artigo, frames animados de contraste em alfa e demonstração de menu; duas fontes se unem, não são dois botões arredondados. A solução deste board é um campo analítico próprio, sem copiar implementação.
- [Google Experiments, Fluid Simulation (Pavel Dobryakov, 2017)](https://experiments.withgoogle.com/fluid-simulation): visual oficial de pigmentos coloridos sobre fundo escuro. Usar interação e profundidade, não replicar a simulação. [MIT](https://github.com/PavelDoGreat/WebGL-Fluid-Simulation/blob/master/LICENSE), nenhum código utilizado.
- [Apple Developer, Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/): transcrição explica lentes, luz, contraste e movimento reduzido. [Newsroom, 9 de junho de 2025](https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/): imagem oficial de desktop mostra controles sobre conteúdo. Extrair a distinção ótica e interação, sem brand, capturas ou imitação de componentes.

## Segunda rodada (25/12/2026): interface menos uniforme
Pedido do dono: "menos uniformidade, elementos de formas mais orgânicas e algum toque dos efeitos de glassmorphism". Causa do que incomodava: só a membrana do player era líquida; o resto eram cápsulas e cartões com quase o mesmo raio, todos do mesmo tamanho.
Vistas rodando no navegador:
- [Creative Gooey Effects, menu e seleção](https://tympanus.net/Development/CreativeGooeyEffects/menu.html): a forma nasce da distância entre os elementos. Usar: união e separação como estado.
- [Metaballs, Varun Vachhar](https://varun.ca/writing/metaballs/): ligação por contorno vetorial. Usar: borda nítida, sem filtro.
- [Organic Shape Morph Ideas, Codrops, 2017](https://tympanus.net/Development/ShapeMorphIdeas/): forma orgânica como fundo de menu. Descartada: a forma não depende do conteúdo.
- [Organic / Blob Design, daisyUI](https://trends.daisyui.com/organic-blob-design/admin/demo/): admin que só varia o raio dos cantos. Contraexemplo útil: continua lendo como cartão.
- [Material 3 Expressive](https://developer.android.com/design/ui/wear/guides/get-started/apply): tamanho e forma conforme a importância.
- [Building Glass for the Web, Aave Labs](https://aave.com/design/building-glass-for-the-web) e [Liquid Glass JS](https://dashersw.github.io/liquid-glass-js/): lente pequena em controle que flutua. Usar a dose da primeira.

Regra: o conteúdo pesa e a superfície se ajusta. Vidro em quatro pontos (controles do player, leitura da curva, menu e aviso do hero), sempre com imagem atrás.
