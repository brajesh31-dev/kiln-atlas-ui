// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
const stage={width:480,height:235};
export const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
export function settle(value,velocity,target,dt,stiffness=170,damping=16){
 let remainder=clamp(Number(dt)||0,0,.065);
 while(remainder>0){const step=Math.min(remainder,.008);velocity+=(stiffness*(target-value)-damping*velocity)*step;value+=velocity*step;remainder-=step;}
 return {value,velocity};
}
const Base=globalThis.HTMLElement??class{};
const css=`<style>
:host{display:block;min-width:0;padding:.7rem;background:#3d3029;border-radius:9px;color:#fff0d6;font:700 .87rem system-ui}
canvas{display:block;width:100%;height:auto;border-radius:5px;box-sizing:border-box;border:1px solid #967259}
label{display:grid;grid-template-columns:1fr auto;gap:.28rem .7rem;margin:.8rem .2rem .3rem}
label span{grid-column:1/-1}
input{width:100%;accent-color:#dfad79;min-height:24px;margin:0}
input:focus-visible{outline:2px solid #ffe1ad;outline-offset:5px}output{font:700 .8rem monospace;align-self:center;min-width:3rem;text-align:right}
small{display:flex;justify-content:space-between;color:#f9dabc;margin:0 .2rem .3rem}
</style>`;
export function round(c,x,y,w,h,r,col,edge){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke();}
}
export function grad(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;}
export function oval(c,x,y,rx,ry,fill,edge,width=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}}
export function line(c,x1,y1,x2,y2,color,width=1){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
export function font(c,s,x,y,t=11,color='#f2d1a3'){c.fillStyle=color;c.font='800 '+t+'px monospace';c.fillText(s,x,y);}
export const random=n=>{const r=Math.sin(19.17*n+3)*28742.773;return r-Math.floor(r);};
export function triangle(c,p,color,edge){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.stroke();}}
function background(c,def){
 round(c,0,0,480,235,6,grad(c,0,0,460,230,['#8a5c43','#574033','#392823']),'#ab8465');
 for(let i=0;i<2600;i++){c.fillStyle=i%2?'#130b0830':'#f8c49930';c.fillRect(random(i)*480,random(i+3200)*235,.3+random(i*3)*1.1,.7);}
 const name=def.title.toUpperCase();font(c,name,15,19,10);line(c,15,224,465,224,'#cba17c82');
 for(let i=0;i<30;i++)line(c,14+i*15,25,14+i*15,i%5?29:33,'#e6bc9575');
 font(c,'KILN ATLAS / MATERIAL STUDY',16,218,9);
}
export function registerOne(key,def,paintArt,registry=globalThis.customElements){
 if(!registry)return;
 const tag='kiln-'+key;if(registry.get(tag))return;
 registry.define(tag,class extends Base{
  connectedCallback(){
   if(this._dispose)return;
   const root=this.shadowRoot??this.attachShadow({mode:'open'});
   root.innerHTML=css+`<canvas width="960" height="470" aria-hidden="true"></canvas><label><span>${def.title}</span><input type="range" min="0" max="${def.max??100}" value="${def.initial}"><output></output></label><small><span>${def.left}</span><span>${def.right}</span></small>`;
   const abort=new AbortController(),signal=abort.signal,canvas=root.querySelector('canvas'),input=root.querySelector('input'),output=root.querySelector('output');
   const motion=matchMedia('(prefers-reduced-motion: reduce)');const c=canvas.getContext('2d',{alpha:false});c?.scale(2,2);
   const board=document.createElement('canvas');board.width=stage.width;board.height=stage.height;
   const bc=board.getContext('2d');if(bc)background(bc,def);
   let value=Number(input.value)/Number(input.max),target=value,velocity=0,previous=0,phase=0,frame=0,hold=0,seen=true;
   const update=()=>{output.value=key==='biscuit-shelf'?`${Number(input.value)+1} / ${def.max+1}`:input.value+'%';input.setAttribute('aria-valuetext',output.value);};
   const paint=()=>{if(c&&bc){c.drawImage(board,0,0);paintArt(c,value,phase);}};
   function tick(now){frame=0;const dt=previous?clamp((now-previous)/1000,0,.035):1/60;previous=now;
      ({value,velocity}=settle(value,velocity,target,dt, key==='biscuit-shelf'?116:180,key==='glaze-reveal'?20:17));
      phase+=Math.abs(value)*dt*(key==='throwing-wheel'?9:4.6);hold+=dt;
      paint();
      const travel=Math.abs(value-target)+Math.abs(velocity);
      if(seen&&!motion.matches&&(travel>.002||hold<.8&&['throwing-wheel','slip-mixer'].includes(key)))frame=requestAnimationFrame(tick);
      else{previous=0;value=target;paint();}
   }
   function go(){hold=0;if(motion.matches||!seen){value=target;velocity=0;paint();return;}if(!frame)frame=requestAnimationFrame(tick);}
   const observe=typeof IntersectionObserver==='function'?new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(!seen){cancelAnimationFrame(frame);frame=0;previous=0;value=target;paint();}else paint();}):null;
   observe?.observe(canvas);update();paint();
   input.addEventListener('input',()=>{target=Number(input.value)/Number(input.max);update();go();this.dispatchEvent(new CustomEvent('kiln:change',{detail:{control:key,value:Number(input.value)},bubbles:true,composed:true}));},{signal});
   motion.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;previous=0;go();},{signal});
   this._dispose=()=>{abort.abort();observe?.disconnect();cancelAnimationFrame(frame);};
  }
  disconnectedCallback(){this._dispose?.();this._dispose=null;}
 });
}
