# Contributing

Start on the affected component’s independent demo. Use [the component index](component-index.json) to identify its entry and the [architecture guide](docs/ARCHITECTURE.md) to distinguish the Draft Gate from the shared studio runtime.

1. Reproduce with a native range and capture the visible value and event payload. For Biscuit Shelf, check the difference between the 0–4 event and the 1–5 readout.
2. Check keyboard and reduced-motion paths before editing artwork. Read [the accessibility checklist](docs/ACCESSIBILITY.md) and keep provenance for original or permitted assets.
3. Run `npm test`, `npm run test:browser`, `npm run build:pages` and `npm run pack:components`. Keep one file per commit and do not hand-edit generated artifacts.
