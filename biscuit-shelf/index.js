// SPDX-License-Identifier: MIT
import {registerOne} from '../shared/studio-core.js';
import {shelf} from './art.js';
export function register(registry=globalThis.customElements){registerOne('biscuit-shelf',{"title": "Shelf position", "left": "Low shelf", "right": "High shelf", "initial": 0, "max": 4},shelf,registry)}
register();
