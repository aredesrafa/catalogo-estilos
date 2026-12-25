module.exports={
 abre:'Soft UI é um rótulo informal, às vezes usado como sinônimo de Neumorphism. Neste catálogo, a separação é deliberadamente didática: Soft UI é o vocabulário de interfaces suaves, com paleta clara, superfícies distintas, sombra difusa, cantos arredondados e hierarquia por contraste tonal. Não depende de extrusão do mesmo fundo nem de formas insufladas. Na Oitava, uma cor escolhida pela pessoa gera a família tonal dos cinco exemplos, e o código ajusta a luminosidade do botão para atingir pelo menos 4,5:1 contra o branco. O gráfico suaviza o trajeto, não os números.',
 refs:[
 ['Creative Tim: Soft UI Dashboard','Cards brancos, sombra difusa e realce cromático organizam um dashboard de alta densidade.','https://www.creative-tim.com/learning-lab/bootstrap/overview/soft-ui-dashboard','Creative Tim, repository MIT consultado; nenhuma imagem ou código importado'],
 ['Google Design: Colors Change','A abordagem Material You mostra como tons derivados de uma cor podem ser coerentes e respeitar contraste. Influência técnica, não equivalência de estilos.','https://design.google/library/colors-change','Google Design, referência proprietária, sem reprodução'],
 ['Android Open Source: Material You','Capturas mostram papéis semânticos adaptativos, superfícies e cor de ação.','https://source.android.com/docs/core/display/material','AOSP, referência visual e documentação consultadas, nada reproduzido'],
 ['Material 3: Buttons','Diferenciar ações preenchidas, tonais, contornadas e textuais preserva a hierarquia mesmo com formas arredondadas.','https://m3.material.io/components/buttons/overview','Google, documentação consultada, sem reproduzir componentes']
 ],
 passos:{recorte:'50% 50%',itens:[
 ['soft-tone-0','Tons','Uma família cromática gera superfície, informação, realce e ação.'],
 ['soft-tone-1','Profundidade discreta','Sombras difusas aparecem em superfícies prioritárias, sem sombra interna ou simulação de material.'],
 ['soft-tone-2','Personalização','Três matizes derivam os tokens da interface, preservando o contraste mínimo do botão principal.'],
 ['soft-tone-3','Atmosfera','Hero original de planos finos sobrepostos e horizonte abstrato.']
 ]},
 casos:[
 ['Soft UI Dashboard','Biblioteca de interface que utiliza o nome Soft UI em aplicações administrativas e componentes.','https://github.com/creativetimofficial/soft-ui-dashboard','Creative Tim / MIT'],
 ['Material You','Sistema de cor adaptativa do Android, referência para perceber como famílias tonais podem mudar sem esconder funções.','https://source.android.com/docs/core/display/material','Android Open Source Project'],
 ['Material 3 Buttons','Sistema com diferentes níveis visuais de ação, útil para separar prioridades por cor e forma.','https://m3.material.io/components/buttons/overview','Google']
 ],
 falha:['**Confundir suave com apagado.** Texto e estados precisam de contraste, não de tons claros indistintos.','**Confundir com Neumorphism.** O efeito aqui não depende de sombras internas e elementos fundidos ao fundo.','**Sombras em tudo.** Preserve a elevação para superfícies e ações que realmente precisam de destaque.','**Suavizar o dado em vez da curva.** O spline passa pelos pontos reais, sem superar os valores adjacentes.'],
 acesso:['A ação principal calcula contraste de pelo menos 4,5:1 em todas as famílias cromáticas.','Rótulos, seleção aria-pressed, inputs nativos e foco visível continuam presentes.','As amostras da curva estão disponíveis no range e por toque; o valor permanece numérico.','Movimento reduzido desativa as transições.'],
 fontes:[['Creative Tim Soft UI Dashboard','https://www.creative-tim.com/learning-lab/bootstrap/overview/soft-ui-dashboard'],['Google Design: Colors Change','https://design.google/library/colors-change'],['Android Open Source Project','https://source.android.com/docs/core/display/material'],['Material Design 3','https://m3.material.io/components/buttons/overview']]
};
