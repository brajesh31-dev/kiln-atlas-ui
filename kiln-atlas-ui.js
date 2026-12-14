// SPDX-License-Identifier: MIT
export {KilnDraftGate} from './draft-gate/index.js';
export {equilibrium,stepThermal} from './shared/thermal-core.js';
import {register as throwing_wheel} from './throwing-wheel/index.js';
import {register as slip_mixer} from './slip-mixer/index.js';
import {register as biscuit_shelf} from './biscuit-shelf/index.js';
import {register as glaze_reveal} from './glaze-reveal/index.js';
import {register as cooling_rack} from './cooling-rack/index.js';
export function registerStudio(registry=globalThis.customElements){
 throwing_wheel(registry);
 slip_mixer(registry);
 biscuit_shelf(registry);
 glaze_reveal(registry);
 cooling_rack(registry);
}
