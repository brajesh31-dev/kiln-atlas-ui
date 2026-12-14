# Release checklist

Check Node and real Chromium results. Verify the Pages version marker on the same main commit before creating a tag. An immutable GitHub release includes a source zip, npm-format archive and checksum. Run an offline installation to confirm package resolution. Keep one file per commit and do not repoint tags. A GitHub package archive is not an npm registry publication.

## Standalone and Pages checks

- Build or check the discovery files with `npm run build:index` or `npm run check:index`.
- Run `npm run build:pages` to create the allowlisted `site/` output. The legacy `src/` browser URLs are generated into Pages only; there is no tracked root source directory.
- `npm run pack:components` creates six scoped npm-format tarballs in `component-dist/`; each is verified with a fresh offline consumer and exactly one registered tag. Registry publication is verified separately.
