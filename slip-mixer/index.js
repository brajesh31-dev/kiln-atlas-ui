// SPDX-License-Identifier: MIT
import {registerOne} from '../shared/studio-core.js';
import {mixer} from './art.js';
export function register(registry=globalThis.customElements){registerOne('slip-mixer',{"title": "Blue slip ratio", "left": "Warm clay", "right": "Blue slip", "initial": 30, "max": 100},mixer,registry)}
register();
