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

Serve the files with a local HTTP server. The module registers the controls without requiring a framework:

```html
<script type="module" src="./src/index.js"></script>
<kiln-draft-gate value="30"></kiln-draft-gate>
```

Run `npm test`, `npm run test:browser` (Chrome), and `npm pack --dry-run`. The examples are illustrative UI, not physical equipment or safety controls. All source and artwork are original, MIT, © 2026 Brajesh Kumar. Public npm publication is separate from GitHub release downloads.
