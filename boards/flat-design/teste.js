module.exports=async({q,qq,ev,z,ok})=>{
 ok('100 unidades exatas',qq('[data-city-cell]').length===100&&qq('[data-city-cell="sp"]').length===38&&qq('[data-city-cell="re"]').length===21&&qq('[data-city-cell="fl"]').length===14&&qq('[data-city-cell="ou"]').length===27);
 q('[data-city="re"]').click();ok('seleção isola parte verdadeira',q('[data-city-value]').textContent==='21%'&&qq('[data-city-cell].dim').length===79&&q('[data-city="re"]').getAttribute('aria-pressed')==='true');
 q('[data-city-reset]').click();ok('limpa seleção',q('[data-city-value]').textContent==='100%'&&qq('[data-city-cell].dim').length===0);
 const t=q('[data-tempo]');t.value=90;ev(t,'input');ok('tempo proporcional',q('[data-pct]').style.width==='75%'&&q('[data-restante]').textContent==='30');
 q('[data-tocar]').click();ok('pausa',q('[data-estado]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-estado]').textContent==='Ao vivo');
};
