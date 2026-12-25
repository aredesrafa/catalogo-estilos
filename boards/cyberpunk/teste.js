// Momentos próprios: espectro, travamento, estação e CTA.
module.exports=async({q,qq,ev,z,ok})=>{
 const pl=q('[data-player]'),f=q('[data-sint]'),signal=q('[data-strength]'),marker=q('[data-marker]');
 ok('80 bandas de espectro',qq('[data-bin]').length===80);
 ok('início na Oitava',pl.classList.contains('locked')&&q('[data-est]').textContent==='Rádio Oitava');
 const inicial=marker.getAttribute('transform');
 f.value='96.2';ev(f,'input');await z(25);
 ok('fora de estação, não inventa recepção',!pl.classList.contains('locked')&&q('[data-est]').textContent==='Sintonia livre'&&q('[data-lock]').textContent==='BUSCANDO SINAL');
 ok('marcador se desloca e sinal cai',marker.getAttribute('transform')!==inicial&&parseInt(signal.textContent)<50);
 q('[data-est-f="98.7"]').click();await z(25);
 ok('preset trava e atualiza frequência',f.value==='98.7'&&pl.classList.contains('locked')&&q('[data-est]').textContent==='Norte FM');
 q('[data-tocar]').click();ok('pausa desliga o sinal',signal.textContent==='0%'&&q('[data-lock]').textContent==='RECEPTOR PAUSADO');
 q('[data-site-listen]').click();await z(25);ok('CTA volta à estação ativa',f.value==='105.8'&&!pl.classList.contains('pausado')&&q('[data-est]').textContent==='Rádio Oitava');
 ok('espectro finito',qq('[data-bin]').every(b=>Number.isFinite(+b.getAttribute('height'))&&+b.getAttribute('height')>=0));
};
