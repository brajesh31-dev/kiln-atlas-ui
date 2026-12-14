// SPDX-License-Identifier: MIT
// Copyright (c) 2026 Brajesh Kumar
export const SLICES=6;
export function ventValue(value){const n=Number(value);return Number.isFinite(n)?Math.max(0,Math.min(1,n)):0;}
export function equilibrium(vent){
 const draft=ventValue(vent);
 return Array.from({length:SLICES},(_,i)=>Math.min(1,(.19+draft*.85)*Math.pow(.67+draft*.21,i)));
}
export function stepThermal(zones,vent,dt){
 const draft=ventValue(vent),target=equilibrium(draft);
 if(!(dt>0&&Number.isFinite(dt)))return zones.map((v,i)=>Number.isFinite(v)?ventValue(v):target[i]);
 const delta=Math.min(.05,dt);
 return target.map((eq,i)=>{
   const value=Number.isFinite(zones[i])?ventValue(zones[i]):eq;
   const upstream=i&&Number.isFinite(zones[i-1])?ventValue(zones[i-1]):.19+draft*.85;
   const ideal=eq*.77+Math.max(0,Math.min(1,upstream*Math.pow(.67+draft*.21,i===0?0:1)))*.23;
   const rate=(ideal>value?3.1:1.35)+(SLICES-i)*.16;
   return ventValue(value+(ideal-value)*(1-Math.exp(-rate*delta)));
 });
}
