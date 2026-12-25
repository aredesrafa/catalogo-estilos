window.reage=(raiz,calmo,casa)=>{
 const q=(s,p=raiz)=>p.querySelector(s),qq=(s,p=raiz)=>[...p.querySelectorAll(s)];
 const player=q('[data-player]'),tempo=q('[data-tempo]'),paths=qq('[data-traj]'),point=q('[data-ponto]'),state=q('[data-estado]');
 let quadro=0,atual=+tempo.value/120;
 // Movimento é uma função do tempo do programa, não energia de áudio.
 // As 11 curvas são a mesma trajetória amostrada em instantes separados.
 function pos(u,t,k){
  const lag=(10-k)/10,theta=2*Math.PI*(u*1.16+t*.84-lag*.25);
  const amplitude=24+35*t, x=12+u*452,
    y=224-176*u+Math.sin(theta)*amplitude*Math.sin(Math.PI*u)+lag*(9+33*Math.sin(Math.PI*u));
  return[x,y];
 }
 function desenha(t){
  paths.forEach((p,k)=>{
    const d=Array.from({length:49},(_,i)=>{const [x,y]=pos(i/48,t,k);return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)}).join('');
    p.setAttribute('d',d);
  });
  const [x,y]=pos(.04+t*.92,t,10);point.setAttribute('transform','translate('+x.toFixed(2)+' '+y.toFixed(2)+')');
  player.style.setProperty('--progresso',t);
 }
 function altera(){
  const alvo=+tempo.value/120,origem=atual;cancelAnimationFrame(quadro);
  if(calmo){atual=alvo;desenha(alvo);return}
  const t0=performance.now(),passo=ag=>{const p=Math.min(1,Math.max(0,(ag-t0)/300)),k=1-(1-p)**3;atual=origem+(alvo-origem)*k;desenha(atual);if(p<1)quadro=requestAnimationFrame(passo)};
  passo(t0);
 }
 desenha(atual);tempo.addEventListener('input',altera);
 qq('[data-salto]').forEach(b=>b.addEventListener('click',altera));
 q('[data-tocar]').addEventListener('click',()=>{state.textContent=player.classList.contains('pausado')?'PAUSADO':'NO AR'});
 qq('[data-listen]').forEach(b=>b.addEventListener('click',()=>{if(player.classList.contains('pausado'))q('[data-tocar]').click();player.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'nearest'});q('[data-tocar]').focus({preventScroll:true})}));
 qq('[data-pagina]').forEach(b=>b.addEventListener('click',()=>{const destino=q('[data-parte="'+b.dataset.pagina+'"]');destino?.scrollIntoView?.({behavior:calmo?'auto':'smooth',block:'start'})}));
};
