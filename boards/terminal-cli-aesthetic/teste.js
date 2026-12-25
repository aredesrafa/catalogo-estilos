module.exports=async({q,qq,ev,z,ok})=>{
 const input=q('[data-command]'),form=q('[data-command-form]'),run=s=>{input.value=s;ev(form,'submit')};
 run('ir 30');ok('comando real muda tempo',q('[data-tempo]').value==='30'&&q('[data-remaining]').textContent==='90'&&qq('[data-tick][data-lit="1"]').length===6);
 run('pausar');ok('pausa pelo shell',q('[data-state]').textContent==='PAUSADO');run('tocar');ok('tocar pelo shell',q('[data-state]').textContent==='NO AR');
 run('ir 121');ok('limite e sem execução arbitrária',q('[data-tempo]').value==='30'&&q('[data-log]').textContent.includes('0 a 120'));run('<script>');ok('saída segura',!q('[data-log] script')&&q('[data-log]').textContent.includes('comando desconhecido'));
 input.dispatchEvent(new input.ownerDocument.defaultView.KeyboardEvent('keydown',{key:'ArrowUp',bubbles:true}));ok('histórico',input.value==='<script>');
 run('limpar');ok('limpar',q('[data-log]').children.length===1);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra',q('[data-sample]').textContent==='29 / 90'&&q('[data-column="5"]').dataset.active==='1');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
};
