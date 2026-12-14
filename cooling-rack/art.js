// SPDX-License-Identifier: MIT
import {clamp,round,grad,oval,line,font,triangle,random} from '../shared/studio-core.js';
export function cooling(c,v){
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
