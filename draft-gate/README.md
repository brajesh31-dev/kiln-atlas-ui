# Draft Gate

Vent state changes the six-zone heating and cooling profile.

[Isolated Pages demo](https://brajesh31-dev.github.io/kiln-atlas-ui/draft-gate/) once deployed. For a local preview, serve the repository over HTTP and open `/draft-gate/`.

## Install just this control

From a Kiln Atlas checkout, run `npm run pack:components`. Copy the following tarball into a consumer folder and install it offline:

```sh
npm install ./brajesh31-dev-kiln-atlas-ui-draft-gate-1.0.0.tgz
```

```js
import '@brajesh31-dev/kiln-atlas-ui-draft-gate';
```

Use `<kiln-draft-gate></kiln-draft-gate>`. This package includes its required runtime and art, and it only registers its own tag. The separate GitHub Packages install is available only after this exact version is published and verified. This page does not assert npmjs.com availability.

The illustration is decorative; adjust the native range with Tab and arrow keys. Values and inputs are illustrative UI, not real kiln equipment. Original artwork and code, MIT © 2026 Brajesh Kumar.
