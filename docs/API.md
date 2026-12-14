# Component and accessibility API

The module registers six custom elements. Each uses a native range with keyboard and assistive input semantics and a keyboard focus outline. The rendered canvas is decorative. No external services, network calls or stored input are used.

`kiln-draft-gate` accepts an initial numeric `value` (0–100) and emits bubbling `kiln:draft` with `{ value }`. The five studio components emit bubbling `kiln:change` with `{ control, value }`; shelf positions use 0–4 and other values use 0–100. A release does not imply real equipment state.

`prefers-reduced-motion` skips movement while keeping the selection, counters, and illustration. Decorative scenes sleep when idle and pause when offscreen. The native input remains usable if a 2D context is not available.

Names: `kiln-draft-gate`, `kiln-throwing-wheel`, `kiln-slip-mixer`, `kiln-biscuit-shelf`, `kiln-glaze-reveal`, `kiln-cooling-rack`.
