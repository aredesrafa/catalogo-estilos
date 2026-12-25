// Baixa uma família do Google Fonts para fonte/letras/, usada nas miniaturas e nas fotos de conferência. Uso: npm run letra -- "Nome da Família" 400 700 [400italic]
// Só entre com famílias sob SIL Open Font License ou Apache 2.0, e registre em LICENCAS.md.
const fs=require('fs');const[,,nome,...pesos]=process.argv;
if(!nome||!pesos.length)throw Error('uso: npm run letra -- "Nome da Família" 400 700');
(async()=>{for(const p of pesos){const w=parseInt(p),it=/italic$/.test(p),u=`https://fonts.googleapis.com/css2?family=${encodeURIComponent(nome).replace(/%20/g,'+')}:${it?'ital,':''}wght@${it?'1,':''}${w}`;
 const r=await fetch(u,{headers:{'user-agent':'curl/8'}});if(!r.ok)throw Error(`${nome} ${p}: ${r.status}, confira o nome e se o peso existe`);
 const link=(await r.text()).match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.ttf)\)/);if(!link)throw Error(`${nome} ${p}: sem arquivo ttf`);
 const f=`${__dirname}/letras/${nome.replace(/ /g,'')}-${p}.ttf`;fs.writeFileSync(f,Buffer.from(await(await fetch(link[1])).arrayBuffer()));console.log(f,fs.statSync(f).size)}})().catch(e=>{console.error(e.message);process.exit(1)});
