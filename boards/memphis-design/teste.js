// Interações próprias deste board. q e qq buscam no board; ev dispara evento; z espera; ok(nome, condição) anota a falha.
module.exports=async({q,qq,ev,z,ok})=>{
 const pl=q('[data-player]'),b=q('.board');ok('começa no laminado da Oitava',b.dataset.pele==='martelo');
 q('[data-est-f="95.8"]').click();await z(120);ok('no caminho aparecem duas folhas',pl.classList.contains('entre'));
 await z(1300);ok('a estação troca a pele do board',b.dataset.pele==='contra'&&q('[data-est]').textContent==='Norte FM'&&q('[data-ler-sint]').textContent==='95,8'&&pl.style.getPropertyValue('--folha')==='1.000');
 const vo=q('[data-vol]');vo.value=3;ev(vo,'input');ok('o volume empilha peças',qq('.v:not(.fora)').length===3);
 q('[data-serie=semana]').click();await z(30);ok('torres mudam de altura',Math.abs(q('.torres i').style.getPropertyValue('--v')-52/90)<.001);
 const m=q('#ct-email'),c=m.closest('.campo');m.value='a@b';ev(m,'input');ok('e-mail incompleto segue em MDF',!c.classList.contains('ok'));m.value='a@b.com';ev(m,'input');ok('e-mail certo ganha laminado',c.classList.contains('ok'));
 const p=q('[value="Noite inteira"]');p.checked=true;ev(p,'change');ok('a bola pula para o pedestal',q('.planos').style.getPropertyValue('--pos')==='2');
};
