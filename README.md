# @dostal/framework (drone-hub)

A shadcn-style component framework for drone property intelligence — plug-and-play
React components (a georeferenced map layer viewer, a 3D mesh/point-cloud viewer,
a geo-anchored model-on-map overlay, a video walkthrough player, a Minecraft-style
terrain voxelizer + real `.schem` exporter), each with its own live demo, usage
snippet, and full documentation page. **Own the viewer, buy only compute** — the
components render/compose everything client-side; heavy geospatial processing
(photogrammetry, terrain baking) is a separate, non-bundled pipeline.

**Full component directory + live demos:** every component lists its live demo
and doc page from the root `/` page of a running instance of this app.

## Components

| Component | Category | What it does |
|---|---|---|
| `<LayerViewer>` | Spatial & 3D | Toggleable, opacity-controlled georeferenced overlays (ortho/hillshade/boundary) draped on a satellite base map (MapLibre GL), with swipe-compare, GPS align, and measurement. |
| `<Model3D>` | Spatial & 3D | Lazy-loaded orbit-and-measure 3D mesh/point-cloud viewer (react-three-fiber). |
| `<LandOverlay>` | Spatial & 3D | A geo-anchored 3D model composited directly onto `<LayerViewer>`'s map at a real lat/lon. |
| `<VoxelTerrain>` | Spatial & 3D | Lazy-loaded blocky, Minecraft-style terrain renderer built from a heightmap grid. |
| `<MinecraftExport>` | Spatial & 3D | Real, spec-compliant Minecraft Sponge Schematic (`.schem`) generator from a `VoxelGrid`. |
| `<ContentEngine>` | Spatial & 3D | Composed per-property page combining `VoxelTerrain`, engineering notes, and flight telemetry. |
| `<VideoTour>` | Video & Media | Scrollytelling walkthrough — steps a floor plan through doorway-linked video clips. |
| `<VideoAnnotator>` | Video & Media | Frame scrubber and zoomable canvas for shapes, points, labels, and PNG export. |
| `<TourBuilder>` | Video & Media | Visual floor-plan authoring studio that exports validated `tour.json` manifests. |
| `<Gallery>` | Video & Media | Keyboard-accessible photo carousel (Embla) with swipe gestures and dot indicators. |
| `<FlightCoverageAnalyzer>` | Pipeline & Ops | Judges nadir drone GPS passes for photogrammetric overlap and coverage verdicts. |
| `<FileUpload>` | Pipeline & Ops | Generic drag-and-drop and click-to-browse file picker primitive (zero runtime deps). |
| `<FileList>` | Pipeline & Ops | Typed manifest file list with content-type icons and direct download links. |
| `<ProcessingStatus>` | Pipeline & Ops | Typed `queued` / `processing` / `done` / `error` status and progress indicator. |

Each component's `docs/components/*.md` file is the full spec/writeup, rendered
live at `/docs/components/<slug>` when this app is running.

## Stack

Next.js 15 (App Router) + React 19 + Tailwind 4, MapLibre GL + `@geomatico/maplibre-cog-protocol`
(COG raster layers) + `@turf/turf` (geo math), `three` + `@react-three/fiber` +
`@react-three/drei` (3D), `react-markdown` + `remark-gfm` (docs rendering),
deployed on Vercel. See `package.json` for the full dependency list and inline
notes on a couple of non-obvious version pins.

## Running locally

```
npm install
npm run dev
```

Everything in this repo is public, ungated, and safe to browse — there is no
passcode/auth layer of any kind here. Most sample data (imagery, terrain,
flight logs) is synthetic/placeholder. Some components ship real, rights-cleared
sample data instead — flight telemetry, an OpenDroneMap photogrammetry
reconstruction, and privacy-checked interior walkthrough video, all from the
maintainer's own property, explicitly released for public use — never
professional-shoot or third-party content, and never anything with people in it.
(Real client-facing property data for other properties + its own access control
live in the separate, private `personal-drone` platform, which pulls this repo
in as its component library.)

## Testing

`npm test` runs the full Vitest + React Testing Library suite (jsdom,
config in `vitest.config.mts`) and **must pass before pushing** — there's no
CI wired up yet, so this is the pre-push check until that lands. Use
`npm run test:watch` while iterating. `npm run test:e2e` runs a small real-browser
Playwright suite (`lib/*.placement.test.ts`) for numeric geo-placement checks
that need a real WebGL context, not jsdom.

## Deployment

This app builds with a `basePath` (`/framework`, see `next.config.ts`) so it can
mount at `tools.mdostal.com/framework` via that hub's multi-zone rewrite pattern.
Set `E2E_NO_BASE_PATH=1` to disable it for local/E2E use against an unprefixed
root.

## Support this project

Free and open source, always. A few ways to help — or just say hi:

- **Use it, star it, file an issue.** Honestly the best support an open-source project can get. → [this project](https://drone-hub-rust.vercel.app)
- **Hire me.** I do fractional-CTO and consulting work — fixing and scaling tech stacks. → [mdostal.com/contact](https://mdostal.com/contact)
- **[Buy me a coffee](https://www.buymeacoffee.com/mdostal)** if it saved you time.
- **More tools like this** → [tools.mdostal.com](https://tools.mdostal.com)
- **Life outside the terminal** → [life.mdostal.com](https://life.mdostal.com)
- **What we're building at Firefly Events** — event discovery, 8,000+ events/day from 7+ sources → [ff.events](https://ff.events)

Always up for a conversation if any of it's useful to you.

## License

MIT — see `LICENSE`.

## 📖 Documentation

Full docs: **https://mdostal.github.io/drone-hub/**
