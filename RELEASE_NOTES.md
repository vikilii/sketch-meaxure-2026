# Release Notes

## Sketch 2026.3 compatibility patch

### Fixed

- Fixed layer export crash after Sketch removed the native `CSSAttributes` selector.
- Preserved CSS output by falling back to style data when native CSS attributes are unavailable.

## Sketch 2026 compatibility patch

Tested with Sketch 2026.2.

### Fixed

- Restored CSS / Code Template output in exported HTML when Sketch 2026 returns empty or failing CSS attributes.
- Fixed manual annotation commands that crashed because Sketch 2026 removed native text behaviour setters.
- Fixed note annotation creation by avoiding the old alignment path and using root-basis frame placement.
- Fixed shared style creation crash: `undefined is not an object (evaluating 't[e].depends')`.
- Fixed exportable/slice annotation crash when `MSLayerArray` is unavailable in newer Sketch versions.
- Pinned `@types/jquery` to `3.5.13` so the legacy TypeScript 3.7 build remains installable.

### Build

```bash
npm install
npm run build
```

The built plugin is generated at `sketch-meaxure.sketchplugin`.
