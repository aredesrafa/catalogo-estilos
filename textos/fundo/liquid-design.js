module.exports={
 abre:'Liquid Design é um rótulo informal, não uma escola com manifesto. Aqui usamos o sentido visual, diferente das grades fluidas que se adaptam à largura da tela. De Aqua a Liquid Glass, passando por experiências de gotas e simulação na web, a linguagem trata a interface como matéria que responde ao gesto. Nesta Oitava, a tensão superficial governa as formas; dados, texto e áreas de toque conservam seus limites.',
 refs:[
 ['Lucas Bebber: Creative Gooey Effects, 2015','A demonstração une círculos ao aproximá-los; a massa contínua é mais expressiva que dois cartões arredondados. O player interpreta essa ideia com um campo de forças próprio.','https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/','Codrops, demonstração e imagens consultadas, nenhum ativo ou código reproduzido'],
 ['Pavel Dobryakov: Fluid Simulation, 2017','O experimento de WebGL mostra o movimento de pigmentos no fluido em vez de uma animação decorativa. Referência de responsividade física; o campo escalar deste board é original e não resolve Navier-Stokes.','https://experiments.withgoogle.com/fluid-simulation','Experiments with Google, imagem consultada; código do projeto sob MIT, não incorporado'],
 ['Apple: Meet Liquid Glass, WWDC 2025','A apresentação explica lente, refração, alteração de espessura e reflexos associados à interação. Aqui a curvatura altera uma malha própria e o reflexo, sem copiar o visual do sistema.','https://developer.apple.com/videos/play/wwdc2025/219/','Apple Developer, documentação e captura oficial consultadas, sem reprodução']
 ],
 passos:{recorte:'50% 50%',itens:[
 ['liquid-0','Gotas','Duas fontes de influência ocupam a superfície. O tempo altera a distância entre seus centros.'],
 ['liquid-1','Membrana','A soma dos campos é recortada por um limiar. Na aproximação, os contornos se fundem; no afastamento, se separam.'],
 ['liquid-2','Lente','A altura da superfície e sua derivada produzem uma normal. A lente desloca o fundo; luz e borda variam com o relevo.'],
 ['liquid-3','Matéria','A fotografia conceitual traduz a mesma tensão em gel azul-petróleo, luz fria e uma franja verde cítrica.']
 ]},
 casos:[
 ['Creative Gooey Effects, 2015','Experimentos de menu, paginação e visualizador demonstram que a união e a separação de formas também podem comunicar mudança de estado.','https://tympanus.net/Development/CreativeGooeyEffects/menu.html','Codrops / Lucas Bebber'],
 ['Fluid Simulation, 2017','Uma simulação interativa de fluidos em WebGL para navegadores, inclusive móveis. O contato coloca energia e cor no campo.','https://paveldogreat.github.io/WebGL-Fluid-Simulation/','Pavel Dobryakov'],
 ['Liquid Glass, 2025','O material de interface anunciado em 9 de junho de 2025 para os sistemas Apple combina efeitos ópticos e transformação dinâmica. É um produto específico, não sinônimo de todo Liquid Design.','https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/','Apple Newsroom']
 ],
 falha:[
 '**Só arredondar.** Quinas generosas não tornam uma interface líquida. O material tem que reagir: a distância entre as gotas muda a topologia, e o controle de período desloca uma massa única.',
 '**Confundir luz com blur.** Glassmorphism pode usar um fundo desfocado e formas estáveis. Aqui a luz é calculada a partir do relevo, e a curva desloca a malha. O shader é uma aproximação óptica, não um simulador físico completo.',
 '**Transformar tudo.** A área de digitação precisa conservar a geometria e o texto não deve se deformar. Reserve o efeito para a superfície interativa, seleção e ação.',
 '**Animar por animar.** A membrana responde à posição do programa, não ao som real. Sem interação não há loop de desenho; isso reduz custo de energia.'
 ],
 acesso:[
 'A faixa nativa tem rótulo, hora e valor falado. A membrana é redundante ao valor, não substitui controles. O modo sem WebGL usa contorno vetorial responsivo ao gesto.',
 'A preferência por redução de movimento desliga a interpolação. Elementos textuais opacos, foco visível, erros escritos e controles de teclado mantêm a leitura mesmo sem os efeitos.'
 ],
 fontes:[
 ['Codrops: Creative Gooey Effects','https://tympanus.net/codrops/2015/03/10/creative-gooey-effects/'],
 ['Google Experiments: Fluid Simulation','https://experiments.withgoogle.com/fluid-simulation'],
 ['Pavel Dobryakov: código e licença MIT','https://github.com/PavelDoGreat/WebGL-Fluid-Simulation'],
 ['Apple: Meet Liquid Glass','https://developer.apple.com/videos/play/wwdc2025/219/'],
 ['Apple Newsroom, 9 de junho de 2025','https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/']
 ]
};
