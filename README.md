# Kiln Atlas UI

![Original kiln cutaway with a clay vessel](assets/mark.svg)

Six material-driven Web Components inspired by a ceramic workshop. Original artwork and motion, no runtime dependencies.

[Live studio](https://brajesh31-dev.github.io/kiln-atlas-ui/) · [Component API](docs/API.md) · [Making of](docs/DESIGN.md) · [Releases](https://github.com/brajesh31-dev/kiln-atlas-ui/releases)

| Component | Reaction |
| --- | --- |
| Draft Gate | Vent state changes the six-zone heating and cooling profile. |
| Throwing Wheel | The clay body's ridges and wheel ticks follow speed. |
| Slip Mixer | Two separate streams feed pigment into a shared basin. |
| Biscuit Shelf | A loaded tray settles at one of five stops. |
| Glaze Reveal | Moving shutters reveal original oxide patterns. |
| Cooling Rack | Heat fades through five separate ceramic pieces. |

Each component has an isolated top-level demo and an independent package manifest. The [component index](component-index.json) links every module and guide. The [Custom Elements Manifest](custom-elements.json) and [llms.txt](llms.txt) describe the public API.

Build all six verified package tarballs locally:

```sh
npm run pack:components
npm install ./component-dist/brajesh31-dev-kiln-atlas-ui-draft-gate-1.0.0.tgz
```

The npm-format tarballs and SHA-256 checksums are written to `component-dist/`. They do not establish availability on GitHub Packages or npmjs.com. Use a registry install only after verifying the exact package version there. The umbrella package remains available as a local umbrella tarball and keeps its root and thermal APIs.

Serve the files with a local HTTP server. The module registers the controls without requiring a framework:

```html
<script type="module" src="./kiln-atlas-ui.js"></script>
<kiln-draft-gate value="30"></kiln-draft-gate>
```

Run `npm test`, `npm run test:browser` (Chrome), `npm run build:pages`, and `npm pack --dry-run`. The examples are illustrative UI, not physical equipment or safety controls. All source and artwork are original, MIT, © 2026 Brajesh Kumar. Public npm publication is separate from GitHub release downloads.
