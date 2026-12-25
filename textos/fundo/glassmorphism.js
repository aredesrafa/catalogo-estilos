module.exports={
 abre:'O vidro convence quando some. O miolo fica quase sem tinta, a borda puxa o fundo para dentro e um fio de luz marca o contorno. Quem faz o espetáculo é o papel de parede: poucas formas, grandes, com arestas nítidas e cor limpa.',
 refs:[
  ['Glasswork, de Kubai087','A base do material: dois pixels de desfoque, a borda que puxa o fundo e o fio de luz em dois cantos. O código foi adaptado com o crédito da licença.','https://github.com/kubai087/glasswork','GitHub, licença MIT'],
  ['Liqui Design, de Fan Li','A hierarquia: vidro para o recipiente, sólido para o que está ativo dentro dele.','https://github.com/leefanv/liqui-design','GitHub, licença MIT'],
  ['Glisse, de Kelvin Zhang','A barra do website e a marca que desliza até o item escolhido.','https://github.com/0kzh/glisse','GitHub, licença MIT']],
 passos:{recorte:'50% 50%',itens:[
  ['vidro-0','Fundo','Folhas curvas modeladas em 3D. São poucas arestas por quadro, porque é nelas que o olho percebe o vidro. Textura fina demais vira ruído, e fundo liso não mostra nada.'],
  ['vidro-1','Desfoque curto','Dois pixels, só o bastante para separar os planos, com um pouco mais de saturação. Desfoque grande fica para as superfícies de leitura, como o formulário.'],
  ['vidro-2','Borda que dobra','Perto do contorno o fundo é puxado para dentro, com o vermelho um pouco mais que o azul. O miolo continua reto. Repare nas faixas quebrando ao entrar no cartão.'],
  ['vidro-3','Tinta e fio de luz','Uma tinta de 15%, um traço claro no alto à esquerda, outro mais fraco embaixo à direita e uma sombra curta. Nada de halo por dentro.'],
  ['vidro-4','Conteúdo','Texto e ícones brancos e opacos. Capa, marcador e botões ativos são sólidos: vidro em cima de vidro embaça a hierarquia.']]},
 casos:[
  ['Windows Vista, 2007','A documentação para desenvolvedores já pedia economia: o efeito pesava na placa de vídeo e, em excesso, nas pessoas.','https://learn.microsoft.com/en-us/archive/msdn-magazine/2007/april/aero-glass-create-special-effects-with-the-desktop-window-manager','MSDN Magazine'],
  ['Windows 11','A Microsoft reserva o acrílico a superfícies que abrem e fecham, como menus. Para o fundo das janelas criou outro material, o Mica, que é opaco.','https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials','Microsoft Learn'],
  ['iOS e macOS','O Liquid Glass fica em barras e controles, fora da camada de conteúdo. Sobre mídia clara, a Apple sugere uma camada escura de 35% atrás do vidro mais transparente.','https://developer.apple.com/design/human-interface-guidelines/materials','Apple HIG'],
  ['iOS 26.1','Depois dos pedidos na fase beta por algo mais opaco, a Apple pôs a escolha nas mãos de quem usa: vidro claro ou tingido.','https://www.macrumors.com/how-to/ios-26-1-reduce-liquid-glass-effects/','MacRumors'],
  ['Lumno, 2026','A página de nova aba do Lumno usa este material, que o autor abriu como Glasswork e é a base deste board. Mostra que dois pixels de desfoque e um bom papel de parede fazem mais que camadas de brilho.','https://github.com/kubai087/glasswork','GitHub, licença MIT'],
  ['Android, 2025','O Google desfoca o fundo do painel de notificações para lembrar que o aplicativo continua ali atrás.','https://blog.google/products-and-platforms/platforms/android/material-3-expressive-android-wearos-launch/','Google']],
 falha:['**Fundo cheio de detalhe.** A primeira versão deste board usava cordas de piano: centenas de linhas finas que o desfoque transformava em névoa rosada. Trocar o fundo mudou mais o resultado que qualquer ajuste no vidro.',
  '**Halo por dentro do cartão.** Uma faixa escura acompanhando a borda por dentro lê como plástico moldado. O brilho precisa caber em um ou dois pixels.',
  '**Vidro sobre vidro.** Cada camada a mais embaça a anterior. Aqui o controle dentro do cartão é sólido ou uma tinta simples, nunca outra lâmina.',
  '**Só com CSS.** O navegador desfoca o fundo, mas em setembro de 2026 o Safari ainda não aceitava a distorção atrás de um elemento. Por isso a borda deste board é desenhada em WebGL, e sem ele fica o mesmo material, sem a dobra.',
  '**Telas longas de trabalho.** No admin, só a navegação é vidro claro. O cadastro usa vidro fosco e denso, porque ali se lê e se digita.'],
 acesso:['Este board é conceitual e põe o efeito em primeiro lugar. O texto branco sobre vidro claro depende do que passa atrás: sobre azul e vermelho lê bem, sobre as faixas creme perde força.',
  'Num produto, escureça a tinta conforme o fundo, como o Glasswork faz ao medir a cena embaixo de cada superfície, ou use o vidro fosco do formulário. E ofereça uma versão opaca: em dezembro de 2026, Safari e Firefox ainda não informam ao site que a pessoa pediu menos transparência. Aqui, quem pede menos movimento recebe o mesmo vidro, parado.'],
 fontes:[['Glasswork, de Kubai087: material e óptica usados aqui (MIT)','https://github.com/kubai087/glasswork'],['Liqui Design, de Fan Li: hierarquia de controles sobre vidro (MIT)','https://github.com/leefanv/liqui-design'],['Glisse, de Kelvin Zhang: barra e seleção (MIT)','https://github.com/0kzh/glisse'],['Josh Comeau: vidro fosco com backdrop-filter','https://www.joshwcomeau.com/css/backdrop-filter/'],['WebKit: filtros SVG em backdrop-filter, em aberto','https://bugs.webkit.org/show_bug.cgi?id=245510'],['Can I use: prefers-reduced-transparency','https://caniuse.com/wf-prefers-reduced-transparency']]
};
