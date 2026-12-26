(function(root){
const palettes=[['#32134d','#ff873c','#ee497d','#155f72','#fff1b7'],['#532565','#a1bd41','#e45a42','#155f72','#f1d454']];
const radii=[14,31,48,65,82,99,116,133,150];
const point=(r,t,k)=>{const a=k/100,phase=4*t+r*.021*a,rad=r*(1+.17*a*Math.sin(phase)+.055*a*Math.cos(2*t-r*.025));return [230+1.67*rad*Math.cos(t),110+rad*Math.sin(t)]};
function contour(r,k,back=false){const points=Array.from({length:97},(_,i)=>point(r,(back?96-i:i)*Math.PI*2/96,k));return points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join('')+'Z'}
function band(i,k){return contour(radii[i+1],k)+contour(radii[i],k,true)}
const api={palettes,band};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.psyForma=api;
})(typeof window!=='undefined'?window:globalThis);
