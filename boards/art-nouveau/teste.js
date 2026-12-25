// Interações próprias deste board. q e qq buscam no board; ev dispara evento; z espera; ok(nome, condição) anota a falha.
module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),lib=q('.lib'),antes=[lib.style.left,qq('.fo.on').length];
 q('[data-salto="15"]').click();await z(900);
 ok('salto de 15 minutos move a libélula e acende a folha',t.value==='56'&&lib.style.left!==antes[0]&&qq('.fo.on').length>antes[1]&&q('[data-agora]').textContent==='23h56');
 t.value=t.max;ev(t,'input');ok('todas as folhas acesas no fim',qq('.fo.on').length===qq('.fo').length);
 q('[data-serie=mes]').click();await z(1300);ok('vidros do gráfico sem NaN',qq('.ceu,.agua,[data-fio]').every(e=>!/NaN/.test(e.getAttribute('d'))));
 const e=q('#ct-email');ok('campo começa sem o visto',!e.closest('.campo').classList.contains('certo'));e.value='a@b.com';ev(e,'input');await z(60);ok('campo certo floresce',e.closest('.campo').classList.contains('certo'));
};
