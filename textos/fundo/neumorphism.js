module.exports={
 abre:'Em dezembro de 2019 Michal Malewicz registrou a expressão Neumorphism em seu artigo, inspirada numa discussão sobre New Skeuomorphism e uma sugestão de Jason Kelley. O conceito de banking de Oleksandr Plyuto circulava na mesma época. Mais que objetos realistas, a proposta é imaginar uma superfície digital contínua que se eleva ou afunda conforme a função. A Oitava transforma essa regra num sistema coerente: o mesmo vetor de luz modifica todos os relevos. Uma cor azul identifica seleção e valor; não se exige que a pessoa enxergue apenas sombra.',
 refs:[
 ['Oleksandr Plyuto: Skeuomorph Mobile Banking','A captura mostra botões e cavidades da mesma família cromática. Aqui se evita copiar objetos e o foco passa para a luz partilhada.','https://dribbble.com/shots/7994421-Skeuomorph-Mobile-Banking','Projeto conceitual, autor creditado, imagem consultada e não reproduzida'],
 ['Michal Malewicz: Neumorphism in user interfaces, 2019','Documenta o início do nome e a discussão de como aproximar profundidade e interfaces modernas.','https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6','Artigo, 17/12/2019, referência proprietária'],
 ['Neumorphism.io','O gerador de Adam Giebl explora os dois deslocamentos de sombra, com uma só cor base.','https://github.com/adamgiebl/neumorphism','BSD-3-Clause, referência consultada, sem incorporar código'],
 ['Synth Android, CRED','A biblioteca diferencia plataformas elevadas de cavidades, com parâmetros de iluminação derivados da cor base.','https://github.com/CRED-CLUB/synth-android','Apache 2.0, referência consultada, sem incorporar código']
 ],
 passos:{recorte:'50% 50%',itens:[
 ['neumorphic-0','Uma superfície','Plano de altura com uma única cor base, sem recortes de fotografias.'],
 ['neumorphic-1','Escavar e elevar','As espessuras são funções contínuas; depressão circular e núcleo elevado.'],
 ['neumorphic-2','Iluminar','O gradiente espacial das alturas gera uma normal; a luz lambertiana e a oclusão aproximada determinam os tons.'],
 ['neumorphic-3','Matéria','O render procedural final mostra apenas uma superfície fosca em relevo, não um objeto literal.']
 ]},
 casos:[
 ['Skeuomorph Mobile Banking, 2019','Conceito de Plyuto que propõe evolução do skeuomorfismo em interfaces bancárias.','https://dribbble.com/shots/7994421-Skeuomorph-Mobile-Banking','Oleksandr Plyuto'],
 ['Synth Android','Biblioteca aberta da CRED, com plataformas de entrada e elevação, além de alternativa para versões Android antigas.','https://github.com/CRED-CLUB/synth-android','CRED / Apache 2.0'],
 ['Neumorphism.io','Ferramenta interativa para explorar sombras e produzir CSS.','https://neumorphism.io/','Adam Giebl']
 ],
 falha:['**Sombra como única pista.** A seleção precisa de texto, cor ou forma identificável.','**Múltiplas luzes arbitrárias.** Uma interface coerente usa a mesma direção de luz e diferentes escalas de profundidade.','**Cópia de aparelhos.** O estilo não exige metal, couro ou madeira; relevo é suficiente.','**Tudo flutua.** As entradas são escavadas e o contorno dá clareza, em vez de criar mais balões.'],
 acesso:['Campos e botões têm rótulos e contornos, foco visível, cor de texto contrastante e estado falado.','O anel é alternativa de toque ao slider nativo com precisão de um minuto.','Mudar o ângulo não altera rótulos, valores ou estados; a cor azul reforça o indicador.'],
 fontes:[['Michal Malewicz, 17/12/2019','https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6'],['Michal Malewicz, acessibilidade, 2021','https://uxdesign.cc/accessibility-vs-design-trends-aeb24a45ef4'],['Synth Android','https://github.com/CRED-CLUB/synth-android']]
};
