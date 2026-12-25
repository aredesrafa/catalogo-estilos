// Interações próprias deste board. q e qq buscam no board; ev dispara evento; z espera; ok(nome, condição) anota a falha.
module.exports=async({q,qq,ev,z,ok})=>{
 const si=q('[data-sint]');
 q('[data-est-f="95.8"]').click();await z(1500);ok('a sombra chega na estação',q('[data-est]').textContent==='Norte FM'&&q('[data-ler-sint]').textContent==='95,8'&&q('[data-est-f="95.8"]').getAttribute('aria-pressed')==='true');
 si.value=98.3;ev(si,'input');await z(30);ok('fora de estação o texto avisa',q('[data-est]').textContent==='Fora de foco'&&qq('[data-est-f][aria-pressed=true]').length===0);
 si.value=100.3;ev(si,'input');ev(si,'change');await z(900);ok('perto da estação ela encaixa',q('[data-ler-sint]').textContent==='100,8');
 const b=()=>q('.barras i').style.getPropertyValue('--v'),antes=b();q('[data-serie=semana]').click();await z(40);ok('blocos do dashboard mudam de altura',b()!==antes);
 ok('sem luz de vídeo o board continua desenhado',!q('.board').classList.contains('luz'));
};
