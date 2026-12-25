module.exports={
 abre:'Com quatro ou cinco formas e uma regra de giro já dá para fazer uma interface inteira. O que separa um sistema de uma estampa é a regra: se ela não aparece, o módulo vira papel de parede.',
 refs:[
  ['Konstrukt, de MarcelMue','A prova de que o desenho está na repetição: cada padrão sai de um único azulejo e de uma ordem de giro. Daqui veio a decisão de definir a rotação antes da cor.','https://github.com/MarcelMue/konstrukt','GitHub, licença MIT'],
  ['Composition of Circles and Semicircles, de Sophie Taeuber-Arp','Círculos e meios círculos do mesmo tamanho em poucas cores, com o movimento saindo só da alternância. É o princípio do painel, não o desenho dele.','https://nmwa.org/art/collection/composition-circles-and-semicircles/','National Museum of Women in the Arts, 1935'],
  ['Modulize, da Snøhetta','Um sistema que serve à marca e ao produto: ilustração, ícone e navegação saem da mesma malha. Por isso aqui os ícones do admin são peças do painel.','https://www.snohetta.com/projects/modulize','Snøhetta, 2022 a 2023'],
  ['(Des)Ordres, recriação da obra de Vera Molnár','Ordem com um desvio medido. O disco faz isso: o desenho é o mesmo, só o ângulo muda.','https://github.com/wmp3/desordres','GitHub, sem licença declarada, usado só como estudo']],
 passos:{recorte:'50% 50%',itens:[
  ['geo-0','Módulo','Um quadrado, um quarto de círculo, duas tintas. Repetido sem giro, é estampa.'],
  ['geo-1','Regra de giro','Cada quadrado gira um passo de 90 graus a mais que o vizinho da esquerda, e a linha de baixo começa dois passos adiante. Nenhuma forma nova entrou.'],
  ['geo-2','Escala','O mesmo repertório em módulos de quatro, dois e um. É o contraste de tamanho que cria um centro.'],
  ['geo-3','Cor','Cinco cores planas mais o quase preto, distribuídas depois que a composição já funcionava em preto e branco.'],
  ['geo-4','Desencaixe','Um disco com o mesmo painel, girado. No player ele é o botão de sintonia: fora da estação a malha desencontra, e na estação ela volta a encaixar.']]},
 casos:[
  ['Azulejos de Athos Bulcão, Brasília','Ele entregava as caixas de azulejo direto aos pedreiros, sem planta de montagem. A orientação era evitar sequências repetidas de propósito. O módulo aguenta porque foi desenhado para qualquer vizinho.','https://www.nsctotal.com.br/cotidiano/athos-bulcao-azulejos-obras-brasilia-historia','NSC Total, 2026'],
  ['MIT Media Lab, 2014','Uma malha de 7 por 7 gera o monograma do laboratório e um sinal próprio para cada um dos 23 grupos de pesquisa.','https://www.dezeen.com/2014/10/29/pentagram-mit-media-lab-rebrand-visual-identity/','Dezeen'],
  ['Modulize, 2022 a 2023','A plataforma de construção modular usa os mesmos ícones como ilustração grande e como navegação do produto, todos sobre ângulos de 45 graus.','https://www.snohetta.com/projects/modulize','Snøhetta']],
 falha:['**Módulo sem papel.** Se a forma só enfeita, ela cansa na segunda tela. Aqui cada uma tem função: a fatia do plano, a tendência no topo da coluna, o campo que fecha em círculo quando está certo.',
  '**Cor antes da composição.** Cinco cores fortes escondem uma malha fraca. Teste o painel em preto e branco: se não se sustenta, a cor não salva.',
  '**Fio entre os módulos.** Quando o lado do quadrado cai em fração de pixel, aparece uma linha fina entre um e outro. O painel deste board tem sempre largura múltipla de oito.',
  '**Vizinhança com Bauhaus e De Stijl.** Vermelho, azul e amarelo com círculo e quadrado já têm dono. Outra paleta e a curva em quarto de círculo mantêm a distância.'],
 acesso:['Forma e cor não podem ser a única pista. O número feito de módulos tem o texto real por baixo para leitor de tela, o erro do campo aparece escrito, e cada fatia de plano vem com nome e descrição.',
  'As duplas de cor do board foram escolhidas entre claro e quase preto, que têm contraste de sobra. O par arriscado é laranja com verde, que fica só no desenho. Quem pede menos movimento vê o painel parado, e a troca de estação acontece sem animação.'],
 fontes:[['Konstrukt, de MarcelMue: padrões construtivos em SVG (MIT)','https://github.com/MarcelMue/konstrukt'],['NMWA: Sophie Taeuber-Arp, Composition of Circles and Semicircles','https://nmwa.org/art/collection/composition-circles-and-semicircles/'],['Snøhetta: Modulize','https://www.snohetta.com/projects/modulize'],['Dezeen: identidade do MIT Media Lab, da Pentagram','https://www.dezeen.com/2014/10/29/pentagram-mit-media-lab-rebrand-visual-identity/'],['NSC Total: os azulejos de Athos Bulcão','https://www.nsctotal.com.br/cotidiano/athos-bulcao-azulejos-obras-brasilia-historia']]
};
