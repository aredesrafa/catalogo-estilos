// Aprofundamento dos estilos que já têm board: um arquivo por estilo em fundo/<slug>.js.
// abre: parágrafo de abertura; refs: referências usadas; passos: etapas de construção, com imagem recortada;
// casos: produto real com fonte; falha e acesso: parágrafos; tabela: medida própria (opcional); fontes: links.
const fs=require('fs'),d=__dirname+'/fundo/';
for(const f of fs.readdirSync(d).filter(f=>f.endsWith('.js')).sort())exports[f.slice(0,-3)]=require(d+f);
