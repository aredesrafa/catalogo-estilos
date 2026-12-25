/* Comportamento comum dos boards. Tudo por atributo data-*, para a mesma marcação servir a qualquer pele. */
window.vivo=(raiz,calmo)=>{
const $=(q,r=raiz)=>r.querySelector(q),$$=(q,r=raiz)=>[...r.querySelectorAll(q)];
const hora=m=>{const t=23*60+m,n=t%60;return Math.floor(t/60)%24+'h'+(n?String(n).padStart(2,'0'):'')};
/* player */
const pl=$('[data-player]');
if(pl){
  const bt=$('[data-tocar]',pl),radio=pl.hasAttribute('data-radio');
  const diz=t=>{const f=$('[data-fala]',pl);if(f)f.textContent=t};
  bt.addEventListener('click',()=>{const p=pl.classList.toggle('pausado');if(radio){bt.setAttribute('aria-pressed',!p);diz(p?'Rádio desligado':'Rádio ligado');$('[data-ler-on]',pl).textContent=p?'Desligado':'Ligado'}else bt.setAttribute('aria-label',p?'Tocar':'Pausar')});
  const tempo=$('[data-tempo]',pl);
  if(tempo){
    const m=()=>{const v=+tempo.value;tempo.style.setProperty('--v',v/1.2+'%');tempo.setAttribute('aria-valuetext',hora(v));$('[data-agora]',pl).textContent=hora(v)};
    tempo.addEventListener('input',m);m();
    $$('[data-salto]',pl).forEach(b=>b.addEventListener('click',()=>{tempo.value=+tempo.value+ +b.dataset.salto;m()}));
  }
  $$('[data-alterna]',pl).forEach(b=>b.addEventListener('click',()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')));
  const si=$('[data-sint]',pl),vo=$('[data-vol]',pl);
  if(si){
    /* o botão tem 36 fotos, uma a cada 10 graus; a faixa inteira do dial dá duas voltas, ou o que disser data-volta */
    const m=()=>{const v=+si.value,f=(v-88)/20,q=((Math.round((f*720-640.8)/10)%36)+36)%36;pl.style.setProperty('--f',f);pl.style.setProperty('--qx',q%6);pl.style.setProperty('--qy',Math.floor(q/6));const l=$('[data-ler-sint]',pl);if(l)l.textContent=v.toFixed(1).replace('.',',');si.setAttribute('aria-valuetext',v.toFixed(1).replace('.',',')+' megahertz'+(Math.abs(v-105.8)<.05?', Rádio Oitava':''))};
    si.addEventListener('input',m);m();
    if(vo){const w=()=>{pl.style.setProperty('--vol',vo.value);const l=$('[data-ler-vol]',pl);if(l)l.textContent=vo.value};vo.addEventListener('input',w);w()}
    const gi=$('[data-giro]',pl),ang=e=>{const r=gi.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
    let a0=0,ac=null;
    if(gi){gi.addEventListener('pointerdown',e=>{gi.setPointerCapture(e.pointerId);a0=ang(e);ac=+si.value});
    gi.addEventListener('pointermove',e=>{if(ac===null)return;const a=ang(e);let d=((a-a0+540)%360+360)%360-180;a0=a;ac=Math.min(108,Math.max(88,ac+d*20/(+pl.dataset.volta||720)));si.value=ac;m()});
    for(const n of ['pointerup','pointercancel'])gi.addEventListener(n,()=>{ac=null})}
  }
}
/* dashboard */
const ds=$('[data-dash]');
if(ds){
  const S=JSON.parse(ds.dataset.dash),cam=s=>s.map((v,i)=>(i?'L':'M')+(i/(s.length-1)*300).toFixed(1)+' '+(92-v/90*86).toFixed(1)).join('');
  let de=S.hoje.s,q=0;
  $$('[data-serie]',ds).forEach(b=>b.addEventListener('click',()=>{
    const x=S[b.dataset.serie],ini=de,t0=performance.now();
    $$('[data-serie]',ds).forEach(o=>o.setAttribute('aria-pressed',o===b));
    $('[data-rot]',ds).textContent=x.r;$('[data-num]',ds).textContent=x.v;$('[data-delta]',ds).textContent=x.d;
    $$('[data-eixo] span',ds).forEach((s,i)=>{s.textContent=x.e[i]});
    cancelAnimationFrame(q);
    const passo=t=>{const k=calmo?1:Math.min(1,Math.max(0,(t-t0)/320)),z=1-(1-k)**3;de=x.s.map((v,i)=>ini[i]+(v-ini[i])*z);const c=cam(de);$('[data-linha]',ds).setAttribute('d',c);$('[data-area]',ds).setAttribute('d',c+'V96H0Z');if(k<1)q=requestAnimationFrame(passo)};
    passo(performance.now());
  }));
}
/* formulários: o erro aparece escrito junto do campo, ao sair dele e no envio */
const num=v=>v.replace(/\D/g,'');
const cnpjOk=v=>{const n=num(v);if(n.length!==14||new Set(n).size===1)return false;const d=k=>{let s=0,p=k-7;for(let i=0;i<k;i++){s+=n[i]*p--;if(p<2)p=9}s=11-s%11;return s>9?0:s};return d(12)===+n[12]&&d(13)===+n[13]};
const cnpj=v=>{const n=num(v).slice(0,14);return n.slice(0,2)+(n.length>2?'.'+n.slice(2,5):'')+(n.length>5?'.'+n.slice(5,8):'')+(n.length>8?'/'+n.slice(8,12):'')+(n.length>12?'-'+n.slice(12):'')};
const tel=v=>{const n=num(v).slice(0,11);if(n.length<3)return n;return '('+n.slice(0,2)+') '+(n.length<7?n.slice(2):n.slice(2,-4)+'-'+n.slice(-4))};
const MASC={cnpj,tel};
const falta=c=>{
  const v=c.value.trim(),n=c.labels&&c.labels[0]?c.labels[0].textContent:'';
  if(c.required&&!v)return 'Preencha o campo '+n+'.';
  if(v&&c.type==='email'&&!/^\S+@\S+\.\S{2,}$/.test(v))return 'O e-mail precisa ter @ e domínio, como nome@exemplo.com.';
  if(v&&c.dataset.mascara==='cnpj'&&!cnpjOk(v))return 'Este CNPJ não confere. Revise os números.';
  return ''};
const pinta=(c,m)=>{const e=$('#'+c.id+'-e');if(!e)return;e.hidden=!m;e.textContent=m;c.closest('.campo').classList.toggle('falha',!!m);if(m){c.setAttribute('aria-invalid','true');c.setAttribute('aria-describedby',e.id)}else{c.removeAttribute('aria-invalid');c.removeAttribute('aria-describedby')}};
const marca=c=>{const m=falta(c);pinta(c,m);return !m};
$$('form[data-form]').forEach(f=>{
  const cs=$$('.campo input,.campo textarea,.campo select',f),av=$('.aviso',f);
  const resumo=()=>{const p=$('[name=plano]:checked',f);if(p){$('[data-r-plano]',f).textContent=p.value;$('[data-r-valor]',f).textContent=p.dataset.valor}};
  cs.forEach(c=>{
    c.addEventListener('input',()=>{const k=MASC[c.dataset.mascara];if(k&&c.selectionStart===c.value.length)c.value=k(c.value);if(c.hasAttribute('aria-invalid'))marca(c);av.hidden=true});
    c.addEventListener('blur',()=>{if(c.value.trim())marca(c)});
  });
  f.addEventListener('submit',e=>{e.preventDefault();const r=cs.filter(c=>!marca(c));av.hidden=!!r.length;if(r.length)r[0].focus();else av.textContent=f.dataset.form==='contato'?'Mensagem enviada. Fique na escuta até meia-noite.':'Cliente salvo. O contrato já pode ser gerado.'});
  const li=$('[data-limpar]',f);if(li)li.addEventListener('click',()=>{f.reset();cs.forEach(c=>pinta(c,''));av.hidden=true;resumo()});
  $$('[name=plano]',f).forEach(p=>p.addEventListener('change',resumo));
});
/* menus de exemplo: só trocam o item atual */
$$('nav button').forEach(b=>b.addEventListener('click',()=>{$$('button',b.closest('nav')).forEach(o=>o.removeAttribute('aria-current'));b.setAttribute('aria-current','page')}));
};
