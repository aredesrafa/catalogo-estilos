// O que dá para conferir em cada estilo sem abrir a página: créditos, aprofundamento, etapas, fontes, travessão e caminho de máquina.
const fs=require('fs'),R=__dirname+'/../',falhas=[],ok=(n,v)=>{if(!v)falhas.push(n)},F=require(R+'textos/fundo.js');
const boards=fs.readdirSync(R+'boards').filter(d=>fs.existsSync(`${R}boards/${d}/board.js`));
for(const s of boards){const f=F[s],o=require(`${R}boards/${s}/board.js`);
 ok(s+': falta CREDITOS.txt',fs.existsSync(`${R}boards/${s}/CREDITOS.txt`));ok(s+': falta textos/fundo/'+s+'.js',f);
 ok(s+': falta rascunhos/'+s+'.md',fs.existsSync(`${R}rascunhos/${s}.md`));
 if(f){ok(s+': de 3 a 5 referências em refs',f.refs&&f.refs.length>=3&&f.refs.length<=5);ok(s+': de 3 a 5 etapas',f.passos.itens.length>=3&&f.passos.itens.length<=5);
  for(const p of f.passos.itens)ok(`${s}: falta fonte/passos/${p[0]}.webp`,fs.existsSync(`${R}fonte/passos/${p[0]}.webp`))}
 for(const n of o.fontes||[]){const[,nome,pesos]=n.match(/^(.*?) ([\d ]+)$/)||[];ok(`${s}: fontes no formato "Nome 400 700"`,nome);
  for(const p of (pesos||'').split(' ').filter(Boolean)){const a=`fonte/letras/${nome.replace(/ /g,'')}-${p}.ttf`;ok(`${s}: falta ${a}`,fs.existsSync(R+a))}}}
for(const s in F)ok(s+': tem aprofundamento e não tem board',boards.includes(s));
const anda=d=>fs.readdirSync(R+d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?anda(d+'/'+e.name):/\.(js|css|txt|md|html)$/.test(e.name)?[d+'/'+e.name]:[]);
for(const f of ['textos','boards','pranchas','rascunhos','fonte'].flatMap(anda)){const t=fs.readFileSync(R+f,'utf8');ok(f+': travessão no texto',!t.includes('\u2014'));ok(f+': caminho de máquina',!/\/home\/user|\/Users\/|\/mnt\//.test(t)||f.endsWith('teste-textos.js'))}
console.log(boards.length,'boards',falhas.length?falhas:'ok');process.exit(falhas.length?1:0);
