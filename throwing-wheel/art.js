// SPDX-License-Identifier: MIT
import {clamp,round,grad,oval,line,font,triangle,random} from '../shared/studio-core.js';
export function wheel(c,v,clock){
 const p=clamp(v,0,1),phase=clock, blur=phase*2;
 oval(c,237,183,158,25,'#251a16b0');oval(c,237,172,135,27,'#695141','#aa8769');oval(c,237,161,140,29,grad(c,100,145,362,183,['#b59a80','#58473a','#aa926f']),'#bfa180');
 for(let i=0;i<24;i++){const a=i*Math.PI/12+phase,x=Math.cos(a)*126,y=Math.sin(a)*25;line(c,237+x*.9,160+y*.9,237+x,160+y,'#e3cfb69e',1);}
 c.save();c.translate(237,130);c.beginPath();c.moveTo(-77,28);c.bezierCurveTo(-93,-12,-81,-44,-48,-58);c.bezierCurveTo(-30,-64,-28,-82,-31,-94);c.lineTo(31,-94);c.bezierCurveTo(28,-80,30,-62,51,-56);c.bezierCurveTo(87,-43,87,-6,76,28);c.closePath();c.fillStyle=grad(c,-90,0,90,-25,['#6f3e2a','#d59a72','#aa674c','#713e30']);c.fill();c.clip();
 for(let i=0;i<58;i++){const y=i*2-91;c.beginPath();c.ellipse(Math.sin(phase+i*.027)*3,y,79,4+Math.sin(i*.07)*2,0,.18,Math.PI-.26);c.strokeStyle=i%3?'#613e307d':'#fed7a959';c.lineWidth=p>.85?.55:1;c.stroke();}
 for(let i=0;i<38;i++){const a=i*.79+blur,x=Math.sin(a)*78,y=-91+random(i+400)*125;c.fillStyle='#f5c39694';c.fillRect(x,y,1+random(i)*2,.85);}
 c.restore();oval(c,237,35,31,7,'#613b2e','#e9ad81');oval(c,237,35,23,4,'#432923');font(c,Math.round(p*120)+' RPM',348,205);
}
