// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
const stage={width:480,height:235};
const definitions={
 'throwing-wheel':{title:'Throwing wheel speed',left:'Stationary',right:'High speed',initial:25},
 'slip-mixer':{title:'Blue slip ratio',left:'Warm clay',right:'Blue slip',initial:30},
 'biscuit-shelf':{title:'Shelf position',left:'Low shelf',right:'High shelf',initial:0,max:4},
 'glaze-reveal':{title:'Glaze shutter position',left:'Closed',right:'Open',initial:0},
 'cooling-rack':{title:'Cooling progress',left:'Hot',right:'Cold',initial:10}
};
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
function round(c,x,y,w,h,r,col,edge){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1;c.stroke();}
}
function grad(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;}
function oval(c,x,y,rx,ry,fill,edge,width=1){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}}
function line(c,x1,y1,x2,y2,color,width=1){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function font(c,s,x,y,t=11,color='#f2d1a3'){c.fillStyle=color;c.font='800 '+t+'px monospace';c.fillText(s,x,y);}
const random=n=>{const r=Math.sin(19.17*n+3)*28742.773;return r-Math.floor(r);};
function triangle(c,p,color,edge){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.stroke();}}
function background(c,key){
 round(c,0,0,480,235,6,grad(c,0,0,460,230,['#8a5c43','#574033','#392823']),'#ab8465');
 for(let i=0;i<2600;i++){c.fillStyle=i%2?'#130b0830':'#f8c49930';c.fillRect(random(i)*480,random(i+3200)*235,.3+random(i*3)*1.1,.7);}
 const name=definitions[key].title.toUpperCase();font(c,name,15,19,10);line(c,15,224,465,224,'#cba17c82');
 for(let i=0;i<30;i++)line(c,14+i*15,25,14+i*15,i%5?29:33,'#e6bc9575');
 font(c,'KILN ATLAS / MATERIAL STUDY',16,218,9);
}
function wheel(c,v,clock){
 const p=clamp(v,0,1),phase=clock, blur=phase*2;
 oval(c,237,183,158,25,'#251a16b0');oval(c,237,172,135,27,'#695141','#aa8769');oval(c,237,161,140,29,grad(c,100,145,362,183,['#b59a80','#58473a','#aa926f']),'#bfa180');
 for(let i=0;i<24;i++){const a=i*Math.PI/12+phase,x=Math.cos(a)*126,y=Math.sin(a)*25;line(c,237+x*.9,160+y*.9,237+x,160+y,'#e3cfb69e',1);}
 c.save();c.translate(237,130);c.beginPath();c.moveTo(-77,28);c.bezierCurveTo(-93,-12,-81,-44,-48,-58);c.bezierCurveTo(-30,-64,-28,-82,-31,-94);c.lineTo(31,-94);c.bezierCurveTo(28,-80,30,-62,51,-56);c.bezierCurveTo(87,-43,87,-6,76,28);c.closePath();c.fillStyle=grad(c,-90,0,90,-25,['#6f3e2a','#d59a72','#aa674c','#713e30']);c.fill();c.clip();
 for(let i=0;i<58;i++){const y=i*2-91;c.beginPath();c.ellipse(Math.sin(phase+i*.027)*3,y,79,4+Math.sin(i*.07)*2,0,.18,Math.PI-.26);c.strokeStyle=i%3?'#613e307d':'#fed7a959';c.lineWidth=p>.85?.55:1;c.stroke();}
 for(let i=0;i<38;i++){const a=i*.79+blur,x=Math.sin(a)*78,y=-91+random(i+400)*125;c.fillStyle='#f5c39694';c.fillRect(x,y,1+random(i)*2,.85);}
 c.restore();oval(c,237,35,31,7,'#613b2e','#e9ad81');oval(c,237,35,23,4,'#432923');font(c,Math.round(p*120)+' RPM',348,205);
}
function mixer(c,v,clock){
 const z=clamp(v,0,1);oval(c,240,187,157,20,'#241814aa');const clay=['#e4ac8b','#a56145'],blue=['#9aa9b5','#415873'];
 for(const [x,colors,a] of [[109,clay,1-z],[367,blue,z]]){
  round(c,x-36,48,72,69,14,grad(c,x-37,45,x+37,110,[colors[0],colors[1],'#323031']),'#d2b197');
  oval(c,x,50,34,9,colors[1],'#d2b197');
  const d=x<240?1:-1;c.beginPath();c.moveTo(x,112);c.bezierCurveTo(x+d*19,128,x+d*48+Math.sin(clock)*5,120,240+d*2,158);c.strokeStyle=colors[0];c.lineWidth=2+a*17;c.stroke();
 }
 oval(c,240,163,106,20,'#ad836e','#edd1af');oval(c,240,160,100,15,`rgb(${Math.round(198-105*z)},${Math.round(115+19*z)},${Math.round(79+79*z)})`,'#f3d0ae');
 for(let i=0;i<7;i++){c.beginPath();c.ellipse(240,159,15+i*11,1+i*1.4,0,(i*.8+clock)%(2*Math.PI),(i*.8+clock)%(2*Math.PI)+2.7);c.lineWidth=1+i*.19;c.strokeStyle=i%2?'#f7d7bd76':'#2a33434e';c.stroke();}
 font(c,Math.round(z*100)+'% BLUE SLIP',342,205);
}
function shelf(c,v){
 const n=clamp(v,0,1);oval(c,240,188,148,19,'#271b16a4');
 for(const x of [94,386]){round(c,x-8,48,16,145,3,grad(c,x-8,0,x+8,0,['#ddb6a0','#8e6c56','#463b34']));for(let i=0;i<5;i++)line(c,x-12,65+i*27,x+12,65+i*27,'#624734',2);}
 const yy=179-n*104;triangle(c,[100,yy,372,yy,390,yy+12,111,yy+12],grad(c,100,yy,390,yy+14,['#ba9c7e','#e5c7a9','#8b6754']),'#baa185');
 for(let i=0;i<3;i++){const x=156+i*76,rx=[28,24,31][i],ry=[9,7,11][i];oval(c,x,yy+1,rx+6,ry,'#40291d80');oval(c,x,yy-7,rx,ry+4,grad(c,x-rx,yy-15,x+rx,yy+5,['#7c493b','#b68065','#d5a382','#855448']),'#cec0a3');oval(c,x,yy-9,rx-7,ry-2,'#885840','#bb8a76');}
 font(c,'SHELF '+(Math.round(n*4)+1)+'/5',351,205);
}
function glaze(c,v){
 const n=clamp(v,0,1),x=143+n*111;
 roundedArea(c,167,43,151,143,9,grad(c,167,43,318,186,['#6c583f','#2f231d']),'#be9f78');
 roundedArea(c,180,58,125,113,8,grad(c,183,64,300,165,['#76523f','#96704c','#54736b','#263f47']),'#dca77a');
 c.save();c.beginPath();c.roundRect(183,60,119,109,7);c.clip();
 for(let i=0;i<364;i++){const x=183+random(i+30)*119,y=61+random(i+400)*108;const color=i%3===0?'#e8cc8b7d':i%3===1?'#a85e3c78':'#243b43a8';oval(c,x,y,.4+random(i*11)*2.4,.4+random(i*17)*2.8,color);}c.restore();
 for(const bx of [x-115,337+n*49]){round(c,bx,45,93,136,4,grad(c,bx,45,bx+93,182,['#a98c79','#695644','#3e3026']),'#ac8c70');for(let i=0;i<5;i++)line(c,bx+9,67+i*20,bx+80,65+i*20,'#d6b3955e',2);}
 font(c,Math.round(n*100)+'% EXPOSED',338,205);
}
function roundedArea(c,x,y,w,h,r,fill,edge){round(c,x,y,w,h,r,fill,edge);}
function cooling(c,v){
 const n=clamp(v,0,1);oval(c,236,181,156,30,'#231612a1');round(c,85,130,308,36,4,grad(c,80,130,390,170,['#bc9f83','#60483b','#41342c']),'#ae8d75');
 for(let i=0;i<16;i++)line(c,97+i*18,135,97+i*18,163,'#e5bc9b65',2);
 for(let i=0;i<5;i++){
  const x=115+i*59,heat=clamp(1-n*(1.29-i*.10),0,1),halo=c.createRadialGradient(x,125,0,x,125,35);
  halo.addColorStop(0,`rgba(244,104,40,${heat*.7})`);halo.addColorStop(1,'#b42c1000');oval(c,x,125,35,32,halo);
  const red=Math.round(146+heat*63),g=Math.round(121+heat*27),b=Math.round(103-heat*20);
  oval(c,x,128,24,12,'#301d19');oval(c,x,122,25,13,`rgb(${red},${g},${b})`,'#d3a081');line(c,x-16,118,x+17,118,'#ffd3af66');
 }
 font(c,Math.round(n*100)+'% COOLED',346,205);
}
const draw={ 'throwing-wheel':wheel,'slip-mixer':mixer,'biscuit-shelf':shelf,'glaze-reveal':glaze,'cooling-rack':cooling};
export function registerStudio(registry=globalThis.customElements){
 if(!registry)return;
 for(const [key,def] of Object.entries(definitions)){
 const tag='kiln-'+key;if(registry.get(tag))continue;
 registry.define(tag,class extends Base{
  connectedCallback(){
   if(this._dispose)return;
   const root=this.shadowRoot??this.attachShadow({mode:'open'});
   root.innerHTML=css+`<canvas width="960" height="470" aria-hidden="true"></canvas><label><span>${def.title}</span><input type="range" min="0" max="${def.max??100}" value="${def.initial}"><output></output></label><small><span>${def.left}</span><span>${def.right}</span></small>`;
   const abort=new AbortController(),signal=abort.signal,canvas=root.querySelector('canvas'),input=root.querySelector('input'),output=root.querySelector('output');
   const motion=matchMedia('(prefers-reduced-motion: reduce)');const c=canvas.getContext('2d',{alpha:false});c?.scale(2,2);
   const board=document.createElement('canvas');board.width=stage.width;board.height=stage.height;
   const bc=board.getContext('2d');if(bc)background(bc,key);
   let value=Number(input.value)/Number(input.max),target=value,velocity=0,previous=0,phase=0,frame=0,hold=0,seen=true;
   const update=()=>{output.value=def.max?`${Number(input.value)+1} / ${def.max+1}`:input.value+'%';input.setAttribute('aria-valuetext',output.value);};
   const paint=()=>{if(c&&bc){c.drawImage(board,0,0);draw[key](c,value,phase);}};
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
}
registerStudio();
