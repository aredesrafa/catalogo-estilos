module.exports=async({q,qq,ev,z,ok})=>{
 const t=q('[data-tempo]'),leaf=q('[data-node="30"]'),start=leaf.getAttribute('cy');q('[data-shape-mode="compact"]').click();ok('estrutura compacta',q('[data-organism]').dataset.shape==='compact'&&leaf.getAttribute('cy')!==start&&qq('[data-branch]').length===31);q('[data-shape-mode="open"]').click();ok('estrutura retorna',leaf.getAttribute('cy')===start);
 t.value=60;ev(t,'input');ok('crescimento 15 ramos inteiros',q('[data-branches]').textContent==='15'&&qq('[data-grow][data-full="1"]').length===15&&q('[data-grow="15"]').getAttribute('stroke-dasharray')==='50.00 100'&&q('[data-remaining]').textContent==='60');
 ok('pais ligados',qq('[data-grow][data-full="1"]').every(e=>+e.dataset.grow===0||q('[data-grow="'+Math.floor((+e.dataset.grow-1)/2)+'"]').dataset.full==='1'));
 t.value=120;ev(t,'input');ok('31 ramos',qq('[data-node][data-lit="1"]').length===31);t.value=0;ev(t,'input');ok('origem',qq('[data-node][data-lit="1"]').length===0);
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');q('[data-tocar]').click();q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
