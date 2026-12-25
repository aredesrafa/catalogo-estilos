const {campo,linha,SERIES}=require('../base.js');
const S0=SERIES.hoje.s,I='boards/anti-design/';
// letra como caixa: o contorno da Times estica até encher o espaço que a deixarem. A fonte do sistema, deformada de propósito.
const LETRAS=(()=>{const o=require('opentype.js'),b=require('fs').readFileSync(__dirname+'/../../fonte/letras/Tinos-700.ttf'),f=o.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength));
 return ch=>{const g=f.charToGlyph(ch).getPath(0,0,100),b=g.getBoundingBox();return[[b.x1,b.y1,b.x2-b.x1,b.y2-b.y1].map(v=>+v.toFixed(1)).join(' '),g.toPathData(1)]}})();
const NUM=Object.fromEntries([...'0123456789.,'].map(c=>[c,LETRAS(c)]));
const letra=(c,g=1,h='')=>{const[v,d]=LETRAS(c);return `<i class="lt${/[.,]/.test(c)?' po':''}" style="--g:${g}${h?`;--h:${h}`:''}"><svg viewBox="${v}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg></i>`};
const grito=(s,gs=[],cls='',hs=[])=>`<span class="gt ${cls}" aria-hidden="true">${[...s].map((c,i)=>letra(c,gs[i]||1,hs[i])).join('')}</span>`;
const risco=(d,cor,w,vb='0 0 400 200',cls='')=>`<svg class="rk ${cls}" viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="square" stroke-linejoin="bevel"/></svg>`;
const EST=[['91.1','Cais FM'],['98.7','Norte FM'],['101.3','Vila FM'],['105.8','Rádio Oitava']];
const player=`<div class="palco pl" data-player data-volta="360">${risco('M-10 150L70 20L110 180L170 30L215 170L280 10L300 185L380 40L420 160','#ff00c8',26,'0 0 400 200','k1')}
 <h4 class="sr">Oitava</h4><div class="eq">${grito('OITAVA',[1.5,.55,1.1,1.4,1.2,1],'',[.72,1,.6,.9,.66,.98])}</div>
 <div class="boca"><img src="${I}boca.webp" alt=""></div>
 <div class="diz"><mark><span data-ler-sint>105,8</span> FM</mark><mark data-est>Rádio Oitava</mark><mark data-mus>Clair de lune, Claude Debussy</mark></div>
 <div class="sinto"><i class="fio"></i><i class="gema" data-giro><img src="${I}ovo.webp" alt=""></i><input type="range" min="88" max="108" step="0.1" value="105.8" aria-label="Sintonia, em megahertz" data-sint></div>
 <ul class="lista">${EST.map(([f,n])=>`<li><button type="button" class="lk" data-est-f="${f}" aria-pressed="${f==='105.8'}">${n}</button></li>`).join('')}</ul>
 <button type="button" class="tocar" aria-label="Pausar" data-tocar>${risco('M10 40L190 22L20 70L195 58L12 100L190 92L30 130L180 122','#0000ff',34,'0 0 200 150')}<b class="i-pausa">Pausa!</b><b class="i-play">Toca!</b></button>
 <label class="vol"><span>Volume (abre a boca)</span><input type="range" min="0" max="10" step="1" value="6" data-vol><output data-ler-vol>6</output></label></div>`;
const dash=`<div class="palco ds" data-dash="${JSON.stringify(SERIES).replace(/"/g,'&quot;')}"><h4><mark data-rot>Ouvintes agora</mark></h4><p class="sr" data-num>12.480</p><div class="num" data-visor>${grito('12.480',[.6,1,.4,1.6,1.1,1.9])}</div>
 <p class="delta"><mark data-delta>8,4% acima do sábado passado</mark></p>
 <div class="graf"><svg viewBox="0 0 300 96" preserveAspectRatio="none" aria-hidden="true"><path data-area d="${linha(S0)}V96H0Z" fill="#ff00c8"/><path data-linha d="${linha(S0)}" fill="none" stroke="#3dff00" stroke-width="13" stroke-linejoin="bevel" vector-effect="non-scaling-stroke"/></svg></div><p class="eixo" data-eixo>${SERIES.hoje.e.map(e=>`<span>${e}</span>`).join('')}</p>
 <div class="tres" role="group" aria-label="Período">${[['hoje','Hoje'],['semana','7 dias'],['mes','30 dias']].map(([k,n],i)=>`<button type="button" class="x${i}" data-serie="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div></div>`;
const cp=(p,k,r,o={})=>campo(p,k,r,o).replace(/<svg.*?<\/svg>/g,'');
const contato=`<form class="palco ct" novalidate data-form="contato"><h4><span class="sr">Fale com o estúdio</span>${grito('FALE',[1,1.6,.95,1.2],'fale')}<i aria-hidden="true">com o estúdio</i></h4><p class="sub">Quem escreve até <mark>meia-noite</mark> é lido no ar.</p>
 ${cp('ct','nome','Nome',{c:'c-95',ac:'off',v:'Helena Prado',req:1})}${cp('ct','email','E-mail',{c:'c-ovo',t:'email',ac:'off',modo:'email',ph:'voce@exemplo.com',req:1})}${cp('ct','assunto','Assunto',{c:'c-azul',op:['Pedir uma música','Falar de parceria','Outro assunto']})}${cp('ct','msg','Mensagem',{c:'c-papel',area:1,v:'Toca a Gymnopédie n.º 1? Hoje faz um ano que a gente se mudou.',req:1})}
 <label class="marca"><input type="checkbox" checked><span class="cx"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 6L52 56L30 30L56 4L4 54" fill="none" stroke="#000" stroke-width="9"/></svg></span><span>Podem ler no ar</span></label>
 <button class="env" type="submit"><span class="sr">Enviar</span>${grito('ENVIAR',[1,1.3,1,.5,1.6,1])}</button><p class="aviso" role="status" hidden></p></form>`;
const PROG=[['22','Câmara lenta','Quartetos de cordas, com Inês Vidal'],['23','Concerto para a madrugada','Duas horas de piano, sem intervalo'],['1','Rádio apagada','Gravações de campo até o sol nascer']];
const ONDE=[['radio','No rádio','105.8 FM, na Grande Florianópolis'],['fone','No celular','Os últimos sete dias, para ouvir de novo'],['caixa','Na caixa de som','Peça “toque a Rádio Oitava”']];
const site=o=>`<div class="palco st"><header class="nav"><b>Oitava</b><nav aria-label="Menu do site de exemplo">${['Início','Hoje','Onde ouvir'].map((n,i)=>`<button type="button" class="lk"${i?'':' aria-current="page"'}>${n}</button>`).join('<i>|</i>')}</nav></header>
 <section class="s1">${o.hero}<div class="s1-t"><h4 class="sr">Concerto para a madrugada</h4><div class="titulo" aria-hidden="true">${grito('CONCERTO',[1.2,.8,1,.7,.6,1.3,.7,1.9],'g1')}<i>para a</i>${grito('MADRUGADA',[1.8,1,.7,.7,1,1.2,.8,.7,1],'g2')}</div><p class="qd"><mark>Sábado, 23h</mark> <mark>105.8 FM</mark></p><p class="lead">Duas horas de piano para quem ainda está acordado.</p><button type="button" class="ouvir"><span>Ouvir agora</span></button></div></section>
 <div class="esteira" aria-hidden="true"><p>${'Ao vivo do estúdio velho&nbsp; <b>NÃO DORMIR</b>&nbsp; Piano&nbsp; <b>PIANO</b>&nbsp; piano&nbsp; '.repeat(4)}</p></div>
 <section class="s2"><h5>Hoje à noite</h5><ol>${PROG.map(([h,n,d],i)=>`<li class="h${i}"><time><span class="sr">${h}h</span>${grito(h+'h',[[.8,1.3,.6],[1,2.6,.8],[.7,.6]][i])}</time><div><b><mark>${n}</mark></b><p>${d}</p></div></li>`).join('')}</ol></section>
 <section class="s3"><h5>Onde ouvir</h5><ul>${ONDE.map(([i,n,d],k)=>`<li class="o${k}"><img src="${I}bit-${i}.png" alt=""><b><mark>${n}</mark></b><p>${d}</p></li>`).join('')}</ul></section></div>`;
const PLANOS=[['Vinheta','R$ 1.200','4 inserções por noite'],['Faixa','R$ 2.900','Nome no programa e 8 inserções'],['Noite inteira','R$ 5.400','Patrocínio único, das 22h às 5h']];
const admin=`<div class="palco ad"><aside class="lado"><nav aria-label="Menu do admin de exemplo">${['Painel','Clientes','Contratos','Faturas'].map((n,k)=>`<button type="button" class="lk m${k}"${k===1?' aria-current="page"':''}>${n}</button>`).join('')}</nav></aside>
 <form class="corpo" novalidate data-form="cliente"><header class="topo"><h4><span class="sr">Novo cliente</span>${grito('NOVO',[1,1.8,.7,1.2],'nv')}<i aria-hidden="true">cliente</i></h4></header>
 <div role="group" aria-label="Empresa" class="bloco b0">${cp('ad','cnpj','CNPJ',{v:'12.345.678/0001-95',modo:'numeric',mask:'cnpj',req:1,ac:'off'})}${cp('ad','segmento','Segmento',{op:['Livraria','Alimentação','Cultura','Serviços']})}${cp('ad','razao','Razão social',{c:'todo',v:'Livraria Maré Alta Ltda.',req:1,ac:'off'})}</div>
 <div role="group" aria-label="Quem responde" class="bloco b1">${cp('ad','resp','Quem responde',{v:'Teresa Quintino',req:1,ac:'off'})}${cp('ad','tel','Telefone',{t:'tel',modo:'tel',mask:'tel',ph:'(48) 0000-0000',ac:'off'})}${cp('ad','mail','E-mail',{c:'todo',t:'email',modo:'email',ph:'financeiro@empresa.com.br',req:1,ac:'off'})}</div>
 <div role="radiogroup" aria-label="Plano" class="planos">${PLANOS.map(([n,p,d],i)=>`<label class="plano p${i}"><input type="radio" name="plano" value="${n}" data-valor="${p}"${i===1?' checked':''}><b>${n}</b><small>${d}</small></label>`).join('')}</div>
 <div class="total">${risco('M-10 160L60 20L90 180L160 30L190 175L260 25L290 170L370 40L410 150','#ff00c8',30)}<p><mark><span data-r-plano>Faixa</span>, por mês, em reais</mark></p><b class="sr" data-r-valor>R$ 2.900</b><div data-preco>${grito('2.900',[1.2,.4,1,1.8,1.3])}</div></div>
 <div class="acoes"><button type="submit" class="salvar">${risco('M10 40L190 22L20 70L195 58L12 100L190 92L30 130L180 122','#3dff00',36,'0 0 200 150')}<b>Salvar</b></button><button type="button" class="lk" data-limpar>Descartar</button></div>
 <p class="aviso" role="status" hidden></p></form></div>`;
module.exports={LETRAS,NUM,grito,
 fontes:[],script:['reage.js'],
 hero:{provisoria:'hero.webp',alt:'Colagem: boca aberta com teclas de piano no lugar dos dentes, ovo frito no lugar da lua e riscos de marcador verde'},
 controle:{classe:'solido',texto:'',nota:'Tudo quebra alguma regra, menos duas: amarelo é o que você precisa saber, azul sublinhado é onde se clica.'},
 html:o=>{const n={player:['Player','Regra quebrada: não deforme a letra. Aqui ela é o equalizador, e o volume abre a boca.'],dash:['Card de dashboard','Regra quebrada: o número tem de caber no cartão.'],contato:['Formulário de contato','Regra quebrada: consistência. Cada campo veio de um lugar.'],site:['Website','Regra quebrada: hierarquia. Tudo grita, mas dia, hora e frequência estão sempre no amarelo.'],admin:['Admin: cadastro de cliente','Regra quebrada: escala. No menu, cresce quem está aberto. No plano, cresce quem custa mais.']},c={player,dash,contato,site:site(o),admin};
  return `<div class="board" data-glifos='${JSON.stringify(NUM)}'>${Object.keys(n).map(k=>`<section class="peca p-${k}" aria-label="${n[k][0]}"><header class="rotulo"><h3>${n[k][0]}</h3><p>${n[k][1]}</p></header>${c[k]}</section>`).join('')}</div>`}
};
