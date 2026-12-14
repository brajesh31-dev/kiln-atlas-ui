// SPDX-License-Identifier: MIT
import {registerOne} from '../shared/studio-core.js';
import {wheel} from './art.js';
export function register(registry=globalThis.customElements){registerOne('throwing-wheel',{"title": "Throwing wheel speed", "left": "Stationary", "right": "High speed", "initial": 25, "max": 100},wheel,registry)}
register();
