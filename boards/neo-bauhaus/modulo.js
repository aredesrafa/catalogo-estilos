(function(root){
const initial=()=>['square','circle','empty','triangle','square','circle','empty','triangle','square'].map(type=>({type,turn:0}));
const labels={square:'Quadrado',circle:'Círculo',triangle:'Triângulo',empty:'Vazio'};
function shape(type,turn=0){const art={square:'<rect x="4" y="4" width="24" height="24" fill="#e54b33"/>',circle:'<circle cx="16" cy="16" r="12" fill="#1747af"/>',triangle:'<path d="M16 3L29 28H3Z" fill="#f7c745"/>',empty:''}[type]||'';return art?'<g transform="rotate('+turn+' 16 16)">'+art+'</g>':''}
function mark(cells){return cells.map((c,i)=>'<g transform="translate('+(i%3*32)+' '+(Math.floor(i/3)*32)+')">'+shape(c.type,c.turn)+'</g>').join('')}
function rotate(cells){const next=Array(9);cells.forEach((c,i)=>{const row=Math.floor(i/3),col=i%3;next[col*3+2-row]={type:c.type,turn:(c.turn+90)%360}});return next}
const api={initial,labels,shape,mark,rotate};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.nbModulo=api;
})(typeof window!=='undefined'?window:globalThis);
