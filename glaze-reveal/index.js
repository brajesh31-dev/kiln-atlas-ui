// SPDX-License-Identifier: MIT
import {registerOne} from '../shared/studio-core.js';
import {glaze} from './art.js';
export function register(registry=globalThis.customElements){registerOne('glaze-reveal',{"title": "Glaze shutter position", "left": "Closed", "right": "Open", "initial": 0, "max": 100},glaze,registry)}
register();
