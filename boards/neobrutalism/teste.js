module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]');t.value=120;ev(t,'input');ok('onda marca duração real',qq('[data-wave].passed').length===28&&q('[data-restante]').textContent==='0');
 q('[data-bar="5"]').click();ok('barra fica pressionada',q('[data-bar="5"]').getAttribute('aria-pressed')==='true'&&q('[data-sample-value]').textContent==='29'&&q('[data-sample-delta]').textContent==='-2 vs. anterior');
 q('[data-serie="mes"]').click();await z(350);ok('seleção fica no mesmo índice e muda de valor',q('[data-bar="5"]').getAttribute('aria-pressed')==='true'&&q('[data-sample-value]').textContent==='53'&&q('[data-sample-delta]').textContent==='+5 vs. anterior');
 const msg=q('#ct-msg');msg.value='Olá Oitava';ev(msg,'input');ok('prévia usa texto real',q('[data-mic-preview]').textContent==='Olá Oitava');const ck=q('.nb-check input');ck.checked=false;ev(ck,'change');ok('prévia respeita consentimento',q('[data-mic-state]').textContent==='Mensagem privada'&&!q('[data-mic-preview]').textContent.includes('Olá Oitava'));
 q('[data-tocar]').click();ok('pausa',q('[data-estado]').textContent==='PAUSA');q('[data-listen]').click();ok('CTA retoma',q('[data-estado]').textContent==='AO VIVO');
};
