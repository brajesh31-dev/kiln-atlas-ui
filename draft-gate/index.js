// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
import {equilibrium,stepThermal,ventValue} from '../shared/thermal-core.js';
const Base=globalThis.HTMLElement??class{};
const rootMarkup=`<style>
:host{display:block;border-radius:14px;padding:1rem;background:#332b27;color:#f5e1ca;font:600 1rem system-ui}.cover{position:relative}.handle{min-height:40px;display:grid;grid-template-columns:1fr auto;gap:.6rem;align-items:center;margin:.65rem .25rem}.handle span{grid-column:1}.handle input{grid-column:1;grid-row:2;width:100%;accent-color:#f0ad78}.handle output{grid-row:2;grid-column:2;font:700 .9rem ui-monospace,monospace;min-width:4rem;text-align:right}.handle input:focus-visible{outline:2px solid #fff5d9;outline-offset:4px}canvas{display:block;width:100%;height:auto;border-radius:6px;border:1px solid #937760;box-sizing:border-box}
</style><div class="cover"><canvas width="840" height="480" aria-hidden="true"></canvas></div><label class="handle"><span>Draft gate aperture</span><input type="range" min="0" max="100" value="30"><output>30%</output></label>`;
const W=420,H=240;
const fill=(c,x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
function rounded(c,x,y,w,h,r,col){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();}
function gradient(c,x1,y1,x2,y2,colors){const g=c.createLinearGradient(x1,y1,x2,y2);colors.forEach((x,i)=>g.addColorStop(i/(colors.length-1),x));return g;}
function noise(n){const x=Math.sin(n*43.471)*48273.442;return x-Math.floor(x);}
function base(c){
 fill(c,0,0,W,H,gradient(c,0,0,W,H,['#74483a','#432e28','#281c18']));
 for(let r=0;r<10;r++)for(let k=-1;k<12;k++){
   const bx=k*41+(r%2)*20, by=r*23+13;
   const brightness=noise(k*37+r*227);
   rounded(c,bx,by,39,20,2,'hsl(16 27% '+(27+brightness*17)+'%)');
   fill(c,bx+2,by+1,34,.7,'#edc49a42');fill(c,bx+1,by+17,37,2,'#21171262');
   for(let i=0;i<8;i++)fill(c,bx+noise(i+311*k+r)*38,by+noise(i*7+r*17)*18,1+noise(i)*2,.65,i%2?'#130a0655':'#f9c69747');
 }
 rounded(c,90,27,241,195,9,'#2d231b');
 rounded(c,99,35,222,178,8,gradient(c,99,35,321,213,['#c89974','#845d44','#422b23']));
 rounded(c,107,41,206,164,6,'#20150f');
 for (let i=0;i<8;i++){const x=99+(i%2)*221,y=48+Math.floor(i/2)*51;c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fillStyle='#543e2e';c.fill();fill(c,x-2,y,4,.7,'#e5c4a180');}
 c.font='800 10px monospace';c.fillStyle='#f1c8a3';c.fillText('KILN ATLAS / SECTION A',18,18);
}
export class KilnDraftGate extends Base{
 connectedCallback(){
  if(this.dispose)return;const s=this.shadowRoot??this.attachShadow({mode:'open'});s.innerHTML=rootMarkup;
  const abort=new AbortController(),signal=abort.signal;
  const cv=s.querySelector('canvas'),c=cv.getContext('2d',{alpha:false});const input=s.querySelector('input'),out=s.querySelector('output');
  const mq=matchMedia('(prefers-reduced-motion:reduce)');const quoted=this.getAttribute('value');input.value=quoted===null?'30':String(Math.round(ventValue(Number(quoted)/100)*100));
  let vent=ventValue(Number(input.value)/100),zones=equilibrium(vent),frame=0,previous=0,fatigue=0;
  const staticArt=document.createElement('canvas');staticArt.width=W;staticArt.height=H;const backing=staticArt.getContext('2d');if(backing)base(backing);if(c)c.scale(2,2);
  const readout=()=>{out.value=Math.round(vent*100)+'%';input.setAttribute('aria-valuetext',out.value+' aperture');};
  const paint=()=>{
   if(!c||!backing)return;c.drawImage(staticArt,0,0);
   for(let i=0;i<6;i++){const y=174-i*23,z=zones[i],g=c.createRadialGradient(207,y,4,207,y,98);
      g.addColorStop(0,'rgba(255,'+Math.round(65+z*120)+','+Math.round(z*94)+','+(z*.93)+')');g.addColorStop(.58,'rgba(206,30,9,'+(z*.67)+')');g.addColorStop(1,'#38170d10');fill(c,108,y-12,205,25,g);
      if(i%2===0){fill(c,113,y+8,196,2,'#e0aa7a6b');fill(c,111,y+10,199,3,'#10090680');}
   }
   c.save();c.translate(207,126);c.beginPath();c.moveTo(-56,34);c.bezierCurveTo(-45,25,-42,2,-39,-11);c.bezierCurveTo(-36,-30,-23,-35,-18,-45);c.lineTo(20,-45);c.bezierCurveTo(26,-35,40,-25,43,-2);c.lineTo(54,35);c.closePath();c.fillStyle=gradient(c,-57,0,54,0,['#442821','#915b43','#d68055','#6c3c2d']);c.fill();c.clip();
   for(let i=0;i<65;i++){const t=noise(i),x=-56+110*t,y=-45+85*noise(i*9);fill(c,x,y,1+noise(i*11)*3,.55,i%2?'#2c161591':'#ffd39b69');}c.restore();
   fill(c,110,184,203,19,gradient(c,110,184,110,203,['#96735b','#594134','#39271f']));
   const valve=119+vent*124;
   rounded(c,119,190,174,9,3,'#392a21');rounded(c,valve,186,48,14,2,gradient(c,valve,186,valve,200,['#d1ae8b','#866747','#482f25']));
   fill(c,valve+8,189,34,2,'#f1d6b29b');
   c.font='700 9px monospace';c.fillStyle='#f3cfa9';c.fillText('VENT '+Math.round(vent*100)+'%',120,216);
  };
  function tick(t){frame=0;const dt=previous?(t-previous)/1000:1/60;previous=t;fatigue+=dt;
   const before=zones;zones=mq.matches?equilibrium(vent):stepThermal(zones,vent,dt);paint();
   if(!mq.matches&&fatigue<4.1&&zones.some((z,i)=>Math.abs(z-before[i])>.00005))frame=requestAnimationFrame(tick);else previous=0;}
  const wake=()=>{fatigue=0;if(mq.matches){zones=equilibrium(vent);paint();return;}if(!frame)frame=requestAnimationFrame(tick);};
  input.addEventListener('input',()=>{vent=ventValue(Number(input.value)/100);readout();wake();this.dispatchEvent(new CustomEvent('kiln:draft',{detail:{value:Math.round(vent*100)},bubbles:true,composed:true}));},{signal});
  mq.addEventListener('change',()=>{if(frame)cancelAnimationFrame(frame);frame=0;previous=0;wake();},{signal});
  readout();paint();this.dispose=()=>{abort.abort();if(frame)cancelAnimationFrame(frame);};
 }
 disconnectedCallback(){this.dispose?.();this.dispose=null;}
}
if(globalThis.customElements&&!customElements.get('kiln-draft-gate'))customElements.define('kiln-draft-gate',KilnDraftGate);
