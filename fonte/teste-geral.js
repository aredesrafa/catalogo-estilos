// Roda todos os testes que não pedem navegador nem placa de vídeo. Uso: npm run teste
const {spawnSync}=require('child_process');let ruim=0;
const roda=(...a)=>{const r=spawnSync(process.execPath,[__dirname+'/'+a[0],...a.slice(1)],{encoding:'utf8'});if(r.status){ruim++;console.log(r.stdout+r.stderr)}console.log(r.status?'FALHOU':'ok',a.join(' '))};
roda('teste-textos.js');roda('teste-boards.js');roda('teste.js','1200');roda('teste.js','400');process.exit(ruim?1:0);
