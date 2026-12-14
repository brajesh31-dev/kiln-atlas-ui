import test from 'node:test';
import assert from 'node:assert/strict';
import {equilibrium,stepThermal} from '../shared/thermal-core.js';
test('draft changes the entire profile without reversing the vertical gradient',()=>{
 const open=equilibrium(1),closed=equilibrium(0);
 assert(open.every((v,i)=>v>closed[i]&&(!i||v<open[i-1])));
});
test('heat moves upward over time and nonfinite values recover safely',()=>{
 const initial=equilibrium(0);
 const after=stepThermal(initial,1,.016);
 assert(after[0]>initial[0]&&after[0]-initial[0]>after[5]-initial[5]);
 assert(stepThermal([Infinity,1,1,1,1,1],.7,.016).every(Number.isFinite));
});
test('cooling takes more time than heating at the same difference',()=>{
 const middle=Array(6).fill(.4);
 const warming=stepThermal(middle,1,.020),cooling=stepThermal(middle,0,.020);
 assert(warming[0]-.4>.4-cooling[0]);
});
