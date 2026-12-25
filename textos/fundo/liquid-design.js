module.exports={
 abre:'Liquid Design é um rótulo informal, não uma escola com manifesto. Aqui usamos o sentido visual, diferente das grades fluidas que se adaptam à largura da tela. De Aqua a Liquid Glass, passando por experiências de gotas e simulação na web, a linguagem trata a interface como matéria que responde ao gesto. Nesta Oitava, uma regra governa tudo: o conteúdo pesa e a superfície se ajusta. Cada texto ou botão é uma caixa, e o contorno nasce da tensão entre elas, então nenhuma forma repete a outra.',
 refs:[
 ['Lucas Bebber: Creative Gooey Effects, 2015','No menu, os botões nascem de uma massa só e se soltam por um pescoço que afina. Na seleção, itens vizinhos viram uma mancha contínua. Daqui veio a regra do board: unir e separar é o que comunica estado.','https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/','Codrops, demonstração e imagens consultadas, demonstrações vistas rodando, nenhum ativo ou código reproduzido'],
 ['Varun Vachhar: Metaballs, 2017','Mostra como ligar formas por um contorno vetorial, sem filtro de desfoque: a borda sai nítida em qualquer tamanho. O board segue o mesmo caminho com outra conta, a união suave de caixas.','https://varun.ca/writing/metaballs/','varun.ca, artigo com demonstrações, a partir do script de Hiroyuki Sato; código não usado'],
 ['Material 3 Expressive, Google, 2025','Recipientes de tamanho e forma diferentes na mesma tela, e botões que mudam de forma com o estado. Foi a referência para largar a cápsula única e dar tamanho conforme a importância.','https://developer.android.com/design/ui/wear/guides/get-started/apply','Android Developers, guia de Wear OS, sem reprodução'],
 ['Aave Labs: Building Glass for the Web','Lente pequena em interruptor, régua e seleção, com o conteúdo nítido fora dela. Deu a dose do vidro aqui: só em peça que flutua e só onde há imagem atrás.','https://aave.com/design/building-glass-for-the-web','aave.com, artigo; a lente do board é código próprio'],
 ['Apple: Meet Liquid Glass, WWDC 2025','A apresentação explica lente, refração, alteração de espessura e reflexos associados à interação. Aqui a curvatura altera uma malha própria e o reflexo, sem copiar o visual do sistema.','https://developer.apple.com/videos/play/wwdc2025/219/','Apple Developer, documentação e captura oficial consultadas, sem reprodução']
 ],
 passos:{recorte:'50% 50%',itens:[
 ['liquid-0','Caixas','Primeiro o conteúdo, em larguras e alturas diferentes conforme o peso de cada item. Se tudo tiver o mesmo tamanho, a forma líquida sai uniforme também.'],
 ['liquid-1','Tensão','Cada ponto da tela sabe a que distância está das caixas. Somadas com suavidade, as distâncias viram curvas de nível, e a linha de valor zero é a borda.'],
 ['liquid-2','Contorno','A borda vira um caminho vetorial: vizinhos se ligam por um pescoço, distantes se soltam. O texto não se deforma, porque a caixa dele está sempre dentro.'],
 ['liquid-3','Matéria','Três matérias: líquido opaco para o conteúdo, tinta cítrica para ação e seleção, lente clara só onde há imagem para refratar.']
 ]},
 casos:[
 ['Creative Gooey Effects, 2015','Experimentos de menu, paginação e visualizador demonstram que a união e a separação de formas também podem comunicar mudança de estado.','https://tympanus.net/Development/CreativeGooeyEffects/menu.html','Codrops / Lucas Bebber'],
 ['Fluid Simulation, 2017','Uma simulação interativa de fluidos em WebGL para navegadores, inclusive móveis. O contato coloca energia e cor no campo.','https://paveldogreat.github.io/WebGL-Fluid-Simulation/','Pavel Dobryakov'],
 ['Liquid Glass, 2025','O material de interface anunciado em 9 de junho de 2025 para os sistemas Apple combina efeitos ópticos e transformação dinâmica. É um produto específico, não sinônimo de todo Liquid Design.','https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/','Apple Newsroom']
 ],
 falha:[
 '**Só arredondar.** Quinas generosas não tornam uma interface líquida: a primeira versão deste board era assim e parecia um conjunto de cápsulas iguais. O contorno precisa depender dos vizinhos e mudar com o estado.',
 '**Confundir luz com blur.** Glassmorphism pode usar um fundo desfocado e formas estáveis. Aqui a borda desloca o que está atrás, e o miolo fica nítido. Vidro em toda parte viraria outro estilo. A lente é uma aproximação óptica, não um simulador físico completo.',
 '**Transformar tudo.** O recipiente pode ser irregular, mas a linha de escrita continua reta e a área de toque continua inteira dentro dele. Texto que ondula cansa na segunda leitura.',
 '**Animar por animar.** A membrana responde à posição do programa, não ao som real. Sem interação não há loop de desenho; isso reduz custo de energia.'
 ],
 acesso:[
 'A faixa nativa tem rótulo, hora e valor falado. A membrana é redundante ao valor, não substitui controles. O modo sem WebGL usa contorno vetorial responsivo ao gesto. A leitura da curva também anda pelo teclado.',
 'A preferência por redução de movimento desliga a interpolação. Elementos textuais opacos, foco visível, erros escritos e controles de teclado mantêm a leitura mesmo sem os efeitos.'
 ],
 fontes:[
 ['Codrops: Creative Gooey Effects','https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/'],
 ['Varun Vachhar: Metaballs','https://varun.ca/writing/metaballs/'],
 ['Android Developers: Material 3 Expressive','https://developer.android.com/design/ui/wear/guides/get-started/apply'],
 ['Aave Labs: Building Glass for the Web','https://aave.com/design/building-glass-for-the-web'],
 ['Google Experiments: Fluid Simulation','https://experiments.withgoogle.com/fluid-simulation'],
 ['Pavel Dobryakov: código e licença MIT','https://github.com/PavelDoGreat/WebGL-Fluid-Simulation'],
 ['Apple: Meet Liquid Glass','https://developer.apple.com/videos/play/wwdc2025/219/'],
 ['Apple Newsroom, 9 de junho de 2025','https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/']
 ]
};
