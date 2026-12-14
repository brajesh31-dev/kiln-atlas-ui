// SPDX-License-Identifier: MIT
import {clamp,round,grad,oval,line,font,triangle,random} from '../shared/studio-core.js';
export function shelf(c,v){
 const n=clamp(v,0,1);oval(c,240,188,148,19,'#271b16a4');
 for(const x of [94,386]){round(c,x-8,48,16,145,3,grad(c,x-8,0,x+8,0,['#ddb6a0','#8e6c56','#463b34']));for(let i=0;i<5;i++)line(c,x-12,65+i*27,x+12,65+i*27,'#624734',2);}
 const yy=179-n*104;triangle(c,[100,yy,372,yy,390,yy+12,111,yy+12],grad(c,100,yy,390,yy+14,['#ba9c7e','#e5c7a9','#8b6754']),'#baa185');
 for(let i=0;i<3;i++){const x=156+i*76,rx=[28,24,31][i],ry=[9,7,11][i];oval(c,x,yy+1,rx+6,ry,'#40291d80');oval(c,x,yy-7,rx,ry+4,grad(c,x-rx,yy-15,x+rx,yy+5,['#7c493b','#b68065','#d5a382','#855448']),'#cec0a3');oval(c,x,yy-9,rx-7,ry-2,'#885840','#bb8a76');}
 font(c,'SHELF '+(Math.round(n*4)+1)+'/5',351,205);
}
