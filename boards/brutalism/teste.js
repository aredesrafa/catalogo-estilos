module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');
 ok('doze juntas funcionais',qq('[data-bloco]').length===12);
 t.value='90';ev(t,'input');ok('tramo segue faixa',q('[data-bloco="90"]').getAttribute('aria-pressed')==='true'&&q('[data-bloco-atual]').textContent==='TRAMO 10 / 12'&&qq('[data-bloco].done').length===9);
 q('[data-bloco="60"]').click();ok('tramo altera minuto',t.value==='60'&&q('[data-agora]').textContent==='0h'&&q('[data-restante]').textContent==='60 MIN RESTANTES');
 q('[data-salto="1"]').click();ok('salto preserva tramo',t.value==='61'&&q('[data-bloco="60"]').getAttribute('aria-pressed')==='true');
 q('[data-tocar]').click();ok('pausa visível',q('[data-estado]').textContent==='PAUSADO');
 q('[data-listen]').click();ok('CTA retoma escuta',q('[data-estado]').textContent==='NO AR');
 q('[data-modo="dados"]').click();ok('dados expostos',!q('[data-vista="dados"]').hidden&&q('[data-vista="grafico"]').hidden&&qq('[data-amostra]').length===14);
 q('[data-serie="mes"]').click();await z(350);ok('mesma fonte de dados',q('[data-amostra="13"]').textContent==='70'&&q('[data-num]').textContent==='8.745');
 q('[data-modo="grafico"]').click();ok('de volta ao gráfico',q('[data-vista="dados"]').hidden&&!q('[data-vista="grafico"]').hidden);
};
