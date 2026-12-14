# Architecture

The [umbrella module](../kiln-atlas-ui.js) registers the six independently installable controls. Each component folder contains its own demo and entry. The [component index](../component-index.json) is the entrypoint map; run `npm run check:index` to detect generated metadata drift.

[Draft Gate](../draft-gate/index.js) uses a dedicated render loop and the [thermal core](../shared/thermal-core.js). The other five use the [studio core](../shared/studio-core.js) plus component-local drawing code. Read the native range or the [public events](API.md), not pixels. Biscuit Shelf exposes 0–4 in its payload while displaying 1–5. Studio illustrations stop continuous frame work when not visible or settled; the range drives state even with reduced motion.

The Pages build stages an allowlisted site and generates legacy `src/` forwarders. A standalone source demo uses sibling shared files, so serve the checkout root and open its folder URL. Standalone npm-format packages instead include the required shared code; their tarballs contain no demo HTML or umbrella. The component versions are independent from the umbrella version. See [Release](RELEASE.md).
