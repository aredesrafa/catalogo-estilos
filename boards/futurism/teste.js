module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),p=q('[data-ponto]'),first=q('[data-traj="10"]');
 ok('onze trajetórias',qq('[data-traj]').length===11);
 const d=first.getAttribute('d'),xy=p.getAttribute('transform');
 t.value='90';ev(t,'input');await z(380);
 ok('trajetória responde à posição',d!==first.getAttribute('d')&&xy!==p.getAttribute('transform')&&q('[data-agora]').textContent==='0h30');
 ok('nenhuma coordenada indefinida',qq('[data-traj]').every(x=>!/(NaN|Infinity)/.test(x.getAttribute('d'))));
 q('[data-salto="-1"]').click();await z(350);ok('salto desloca ponto',t.value==='89');
 q('[data-tocar]').click();ok('pausa com texto',q('[data-estado]').textContent==='PAUSADO');
 q('[data-listen]').click();ok('CTA retoma escuta',q('[data-estado]').textContent==='NO AR'&&!q('[data-player]').classList.contains('pausado'));
};
