// SPDX-License-Identifier: MIT
import {registerOne} from '../shared/studio-core.js';
import {cooling} from './art.js';
export function register(registry=globalThis.customElements){registerOne('cooling-rack',{"title": "Cooling progress", "left": "Hot", "right": "Cold", "initial": 10, "max": 100},cooling,registry)}
register();
