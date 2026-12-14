// SPDX-License-Identifier: MIT
import {clamp,round,grad,oval,line,font,triangle,random} from '../shared/studio-core.js';
export function glaze(c,v){
 const n=clamp(v,0,1),x=143+n*111;
 round(c,167,43,151,143,9,grad(c,167,43,318,186,['#6c583f','#2f231d']),'#be9f78');
 round(c,180,58,125,113,8,grad(c,183,64,300,165,['#76523f','#96704c','#54736b','#263f47']),'#dca77a');
 c.save();c.beginPath();c.roundRect(183,60,119,109,7);c.clip();
 for(let i=0;i<364;i++){const x=183+random(i+30)*119,y=61+random(i+400)*108;const color=i%3===0?'#e8cc8b7d':i%3===1?'#a85e3c78':'#243b43a8';oval(c,x,y,.4+random(i*11)*2.4,.4+random(i*17)*2.8,color);}c.restore();
 for(const bx of [x-115,337+n*49]){round(c,bx,45,93,136,4,grad(c,bx,45,bx+93,182,['#a98c79','#695644','#3e3026']),'#ac8c70');for(let i=0;i<5;i++)line(c,bx+9,67+i*20,bx+80,65+i*20,'#d6b3955e',2);}
 font(c,Math.round(n*100)+'% EXPOSED',338,205);
}
