// SPDX-License-Identifier: MIT
import {clamp,round,grad,oval,line,font,triangle,random} from '../shared/studio-core.js';
export function mixer(c,v,clock){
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
