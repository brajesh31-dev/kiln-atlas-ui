# Kiln Atlas UI

![Original kiln cutaway with a clay vessel](assets/mark.svg)

[![Live demo](https://img.shields.io/badge/Live-demo-166c72)](https://brajesh31-dev.github.io/kiln-atlas-ui/) [![GitHub release v1.1.0](https://img.shields.io/badge/Release-v1.1.0-356449)](https://github.com/brajesh31-dev/kiln-atlas-ui/releases/tag/v1.1.0) [![MIT license](https://img.shields.io/badge/License-MIT-614b75)](LICENSE) [![GitHub Actions](https://img.shields.io/badge/GitHub-Actions-444b55)](https://github.com/brajesh31-dev/kiln-atlas-ui/actions)

Six material-driven Web Components inspired by a ceramic workshop. Original artwork and motion, no runtime dependencies.

[Live studio](https://brajesh31-dev.github.io/kiln-atlas-ui/) · [Component API](docs/API.md) · [Making of](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Releases](https://github.com/brajesh31-dev/kiln-atlas-ui/releases)

## 🧭 Contents

1. [Studio controls and standalone demos](#studio-controls)
2. [Install an existing archive](#install)
3. [Develop locally](#develop-locally)
4. [Documentation and contribution](#documentation-and-contribution)

## Studio controls

| Component | Reaction |
| --- | --- |
| Draft Gate | Vent state changes the six-zone heating and cooling profile. |
| Throwing Wheel | The clay body's ridges and wheel ticks follow speed. |
| Slip Mixer | Two separate streams feed pigment into a shared basin. |
| Biscuit Shelf | A loaded tray settles at one of five stops. |
| Glaze Reveal | Moving shutters reveal original oxide patterns. |
| Cooling Rack | Heat fades through five separate ceramic pieces. |

Start with [Throwing Wheel](https://brajesh31-dev.github.io/kiln-atlas-ui/throwing-wheel/) to see how the ridges and tick marks respond to the wheel’s speed. Every studio control also has a standalone demo:

- [draft-gate](https://brajesh31-dev.github.io/kiln-atlas-ui/draft-gate/)
- [throwing-wheel](https://brajesh31-dev.github.io/kiln-atlas-ui/throwing-wheel/)
- [slip-mixer](https://brajesh31-dev.github.io/kiln-atlas-ui/slip-mixer/)
- [biscuit-shelf](https://brajesh31-dev.github.io/kiln-atlas-ui/biscuit-shelf/)
- [glaze-reveal](https://brajesh31-dev.github.io/kiln-atlas-ui/glaze-reveal/)
- [cooling-rack](https://brajesh31-dev.github.io/kiln-atlas-ui/cooling-rack/)

Each component has an isolated top-level demo and an independent package manifest. The [component index](component-index.json) links every module and guide. The [Custom Elements Manifest](custom-elements.json) and [llms.txt](llms.txt) describe the public API.

## Install

Build all six verified package tarballs locally:

```sh
npm run pack:components
npm install --offline ./component-dist/brajesh31-dev-kiln-atlas-ui-draft-gate-1.0.0.tgz
```

Component archive versions are independent of the umbrella version; use the exact filename from `component-dist/SHA256SUMS` rather than substituting the umbrella version. The npm-format tarballs and SHA-256 checksums are written to `component-dist/`. They do not establish availability on GitHub Packages or npmjs.com. Use a registry install only after verifying the exact package version there. The umbrella package remains available as a local umbrella tarball and keeps its root and thermal APIs.

## Develop locally

Serve the repository root with a local HTTP server (for example, `python3 -m http.server 8080`) so isolated demos can reach the shared runtime. The module registers the controls without requiring a framework:

```html
<script type="module" src="./kiln-atlas-ui.js"></script>
<kiln-draft-gate value="30"></kiln-draft-gate>
```

Run `npm test`, `npm run test:browser` (Chrome), `npm run build:pages`, and `npm pack --dry-run`. The examples are illustrative UI, not physical equipment or safety controls. All source and artwork are original, MIT, © 2026 Brajesh Kumar. Public npm publication is separate from GitHub release downloads.

## Documentation and contribution

Start with [host integration and a worked form example](docs/INTEGRATION.md). Then use the [component API](docs/API.md), [architecture](docs/ARCHITECTURE.md), or [accessibility checklist](docs/ACCESSIBILITY.md) for the layer you are changing. For repository work see [contributing](CONTRIBUTING.md), [support](SUPPORT.md), [code of conduct](CODE_OF_CONDUCT.md), and [security reporting](SECURITY.md).
