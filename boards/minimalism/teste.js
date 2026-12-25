module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),a=q('[data-audindice]'),dot=q('[data-amostra]');
 t.value='90';ev(t,'input');
 ok('relógio e ponto sincronizados',q('[data-horas]').textContent==='00'&&q('[data-minutos]').textContent==='30'&&q('[data-restante]').textContent==='30'&&q('[data-agora]').textContent==='0h30');
 q('[data-minuto="60"]').click();ok('marco selecionável',t.value==='60'&&q('[data-minutos]').textContent==='00');
 q('[data-salto="1"]').click();ok('salto atualiza relógio',t.value==='61'&&q('[data-minutos]').textContent==='01');
 q('[data-tocar]').click();ok('pausa visível',q('[data-estado]').textContent==='Pausado');
 q('[data-listen]').click();ok('CTA retoma escuta',q('[data-estado]').textContent==='No ar');
 a.value='6';ev(a,'input');ok('ponto ligado à amostra',+dot.getAttribute('cx')>0&&+dot.getAttribute('cx')<300&&q('[data-amostra-valor]').textContent==='36 / 90');
 q('[data-serie="mes"]').click();await z(360);
 const nums=q('[data-linha]').getAttribute('d').match(/-?\d+(?:\.\d+)?/g).map(Number);
 ok('ponto segue curva trocada',q('[data-amostra-valor]').textContent==='49 / 90'&&+dot.getAttribute('cx')===nums[12]&&+dot.getAttribute('cy')===nums[13]);
};
