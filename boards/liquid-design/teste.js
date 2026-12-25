module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),s=q('[data-superficie]'),m=q('[data-membrana]'),d=m.getAttribute('d');
 t.value='112';ev(t,'input');await z(380);
 ok('membrana responde ao tempo',m.getAttribute('d')!==d&&q('[data-materia]').textContent==='GOTA · 93%'&&+s.dataset.tensao>93);
 ok('separação das gotas',m.getAttribute('d').split('M').length===3&&!/(NaN|Infinity)/.test(m.getAttribute('d')));
 q('[data-salto="-1"]').click();await z(350);ok('salto atualiza tensão',t.value==='111'&&q('[data-agora]').textContent==='0h51');
 q('[data-tocar]').click();ok('pausa textual',q('[data-estado]').textContent==='Pausado'&&q('[data-action]').textContent==='Ouvir');
 q('[data-listen]').click();ok('CTA retoma a escuta',q('[data-estado]').textContent==='No ar');
 q('[data-serie="mes"]').click();await z(350);ok('seletor acompanha período',q('.l-segment').style.getPropertyValue('--period')==='2'&&q('[data-num]').textContent==='8.745');
 q('[data-ler]').value='13';ev(q('[data-ler]'),'input');ok('leitura da curva',q('[data-leitura] b').textContent==='100%'&&/100% do pico/.test(q('[data-ler]').getAttribute('aria-valuetext')));
 ok('curva suave segue os dados',/^M[\d. ]+C/.test(q('[data-onda]').getAttribute('d'))&&!/NaN/.test(q('[data-onda]').getAttribute('d')));
 // contorno com medidas de mentira: junto é uma massa só, pausado são três gotas, e o texto cabe dentro
 const F=require('./forma.js'),ilha=q('.l-ilha'),B={'l-volta':{x:21,y:51,w:60,h:60},'l-play':{x:101,y:14,w:112,h:100},'l-vai':{x:233,y:25,w:70,h:68}},cx=e=>B[e.className]||B[e.parentElement.className];
 const massa=()=>{const c=F.corpo(ilha,cx).camadas.find(c=>c.n.dataset.c==='vidro');return{d:F.contorno(c.f,-26,-26,360,160),f:c.f}},partes=d=>d.split('M').length-1;
 const junto=massa();ok('controles numa massa só',partes(junto.d)===1&&!/NaN|Infinity/.test(junto.d));ok('botão inteiro dentro do vidro',Object.values(B).every(b=>[.2,.5,.8].every(i=>[.2,.5,.8].every(j=>junto.f(b.x+b.w*i,b.y+b.h*j)<0))));
 q('[data-tocar]').click();ok('pausado, três gotas',partes(massa().d)===3);q('[data-tocar]').click();
 for(const v of [0,.34,.9,1]){const t=F.fio(300,v);ok('fio do tempo '+v,partes(t.cheio)===1&&!/NaN/.test(t.cheio+t.resto))}
 qq('[data-corpo]').forEach(c=>{const n=F.corpo(c,()=>({x:10,y:10,w:80,h:40}));ok('corpo sem forma '+(c.className||c.tagName),n.camadas.length&&n.camadas.every(k=>k.fs.length||k.n.dataset.segue))});
};
