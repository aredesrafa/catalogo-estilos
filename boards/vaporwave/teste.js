module.exports=async({q,qq,ev,z,ok})=>{
 const w=q('[data-window="track"]'),h=q('[data-handle="track"]');const start=+w.dataset.x;
 h.dispatchEvent(new w.ownerDocument.defaultView.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true}));ok('mover por teclado',+w.dataset.x>start&&q('[data-desktop]').dataset.front==='track');q('[data-window-focus="log"]').click();ok('foco na janela log',q('[data-desktop]').dataset.front==='log'&&q('[data-window="log"]').style.zIndex==='3');q('[data-win-reset]').click();ok('reorganiza janelas',+w.dataset.x===start&&q('[data-desktop]').dataset.front==='track');
 const t=q('[data-tempo]');t.value=30;ev(t,'input');ok('6 de 24 blocos do tempo',qq('[data-tile]').filter(b=>b.style.getPropertyValue('--fill')==='100%').length===6&&q('[data-remaining]').textContent==='90');
 const i=q('[data-inspect]');i.value=5;ev(i,'input');ok('amostra real',q('[data-sample]').textContent==='29 / 90');q('[data-serie="mes"]').click();await z(350);ok('mês',q('[data-sample]').textContent==='53 / 90');
 q('[data-tocar]').click();ok('pausa',q('[data-state]').textContent==='Pausado');q('[data-listen]').click();ok('CTA retoma',q('[data-state]').textContent==='No ar');
};
