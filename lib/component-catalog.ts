export type ComponentCategory = "Spatial & 3D" | "Video & Media" | "Pipeline & Ops";

export interface ComponentCatalogEntry {
  name: string;
  slug: string;
  category: ComponentCategory;
  description: string;
  demoHref: string | null;
  demoLabel: string;
  docHref: string;
  installCmd: string;
  componentPath: string;
  controlsHint: string;
  dataBadge: string;
  heavy3d?: boolean;
  note?: { text: string; href: string; label: string };
}

export const COMPONENT_CATALOG: readonly ComponentCatalogEntry[] = [
  {
    name: "LayerViewer",
    slug: "layer-viewer",
    category: "Spatial & 3D",
    description: "Toggleable, opacity-controlled georeferenced overlays draped on a satellite base map.",
    demoHref: "/components/layer-viewer",
    demoLabel: "Live demo",
    docHref: "/docs/components/layer-viewer",
    installCmd: "npm install maplibre-gl @geomatico/maplibre-cog-protocol @turf/turf",
    componentPath: "components/LayerViewer/",
    controlsHint: "Drag to pan · Scroll to zoom · Toggle layers, adjust opacity, swipe compare, or align",
    dataBadge: "Real ODM Ortho + DSM",
  },
  {
    name: "Model3D",
    slug: "model3d",
    category: "Spatial & 3D",
    description: "Orbit-and-measure 3D mesh / point-cloud viewer for a property's photogrammetry output.",
    demoHref: "/components/model3d",
    demoLabel: "Live demo",
    docHref: "/docs/components/model3d",
    installCmd: "npm install three @react-three/fiber @react-three/drei",
    componentPath: "components/Model3D/",
    controlsHint: "Drag to orbit · Scroll to zoom · Toggle Measure to click two points",
    dataBadge: "Real ODM Mesh + Terrain",
    heavy3d: true,
  },
  {
    name: "LandOverlay",
    slug: "land-overlay",
    category: "Spatial & 3D",
    description:
      "A geo-anchored 3D model draped onto the georeferenced satellite map at a real lat/lon, alongside the ortho/hillshade/boundary layers.",
    demoHref: "/components/land-overlay",
    demoLabel: "Live demo",
    docHref: "/docs/components/land-overlay",
    installCmd: "npm install maplibre-gl three @geomatico/maplibre-cog-protocol",
    componentPath: "components/LayerViewer/ + lib/maplibre-model-layer.ts",
    controlsHint: "Drag to pan · Right-drag or Ctrl-drag to tilt 3D pitch · Toggle map layers",
    dataBadge: "Real Ortho + glTF Anchor",
  },
  {
    name: "VoxelTerrain",
    slug: "voxel-terrain",
    category: "Spatial & 3D",
    description:
      "Blocky, Minecraft-style terrain renderer — a VoxelGrid of stacked, height-banded cubes with a sample structure on top, orbit-controllable.",
    demoHref: "/components/voxel-terrain",
    demoLabel: "Live demo",
    docHref: "/docs/components/voxel-terrain",
    installCmd: "npm install three @react-three/fiber @react-three/drei prismarine-nbt",
    componentPath: "components/VoxelTerrain/",
    controlsHint: "Switch terrain sample · Drag to orbit · Scroll to zoom · Download .schem",
    dataBadge: "USGS 3DEP + 2806 Prado",
    heavy3d: true,
  },
  {
    name: "VideoTour",
    slug: "video-tour",
    category: "Video & Media",
    description: "Scrollytelling walkthrough that steps a floor plan through doorway-linked video clips.",
    demoHref: "/components/video-tour",
    demoLabel: "Live demo",
    docHref: "/docs/components/video-tour",
    installCmd: "npm install lucide-react",
    componentPath: "components/VideoTour/",
    controlsHint: "Click rooms on the floor plan or doorway buttons to fly between rooms",
    dataBadge: "Real Interior Clips",
  },
  {
    name: "VideoAnnotator",
    slug: "video-annotator",
    category: "Video & Media",
    description:
      "Scrub, zoom, and draw shapes/points/labels over a clip, then export the current frame + annotations as a PNG.",
    demoHref: "/components/video-annotator",
    demoLabel: "Live demo",
    docHref: "/docs/components/video-annotator",
    installCmd: "npm install lucide-react",
    componentPath: "components/VideoAnnotator/",
    controlsHint: "Play/scrub frame · Zoom/pan canvas · Draw pins, boxes, or labels · Export PNG",
    dataBadge: "Interactive Canvas",
  },
  {
    name: "TourBuilder",
    slug: "tour-builder",
    category: "Video & Media",
    description:
      "Visual authoring tool for VideoTour manifests — upload a floorplan, click to place rooms, wire up doorways, export a real, validated tour.json.",
    demoHref: "/components/tour-builder",
    demoLabel: "Live demo",
    docHref: "/docs/components/tour-builder",
    installCmd: "npm install lucide-react",
    componentPath: "components/TourBuilder/",
    controlsHint: "Upload floorplan · Click to place room pins · Wire doorway links · Export JSON",
    dataBadge: "Visual Authoring",
  },
  {
    name: "Gallery",
    slug: "gallery",
    category: "Video & Media",
    description: "A trivial, embla-backed plain shots carousel — prev/next, arrow-key nav, and dot indicators over a fixed image list.",
    demoHref: "/components/gallery",
    demoLabel: "Live demo",
    docHref: "/docs/components/gallery",
    installCmd: "npm install embla-carousel-react",
    componentPath: "components/Gallery/",
    controlsHint: "Click prev/next, swipe, use Left/Right arrow keys, or tap dot indicators",
    dataBadge: "Sample Stills",
  },
  {
    name: "FlightCoverageAnalyzer",
    slug: "flight-coverage-analyzer",
    category: "Pipeline & Ops",
    description:
      "Judges nadir drone passes for photogrammetric grid validity — green/amber/red verdict on side overlap and coverage, demoed against real flight telemetry.",
    demoHref: "/components/flight-coverage-analyzer",
    demoLabel: "Live demo",
    docHref: "/docs/components/flight-coverage-analyzer",
    installCmd: "npm install @turf/turf",
    componentPath: "components/FlightCoverageAnalyzer/",
    controlsHint: "Inspect pass footprints and switch flight presets to review overlap verdicts",
    dataBadge: "Real GPS Telemetry",
  },
  {
    name: "ContentEngine",
    slug: "content-engine",
    category: "Spatial & 3D",
    description:
      "A per-property page composing VoxelTerrain plus sample engineering docs and flight-log telemetry — \"the engineering, the minecraft of it, the flight docs.\"",
    demoHref: "/properties/2806-prado/engine",
    demoLabel: "Live demo",
    docHref: "/docs/components/content-engine",
    installCmd: "npm install three @react-three/fiber @react-three/drei react-markdown remark-gfm",
    componentPath: "app/properties/[slug]/engine/",
    controlsHint: "Explore composed voxel terrain, engineering notes, and flight log together",
    dataBadge: "Composed Property Page",
  },
  {
    name: "MinecraftExport",
    slug: "minecraft-export",
    category: "Spatial & 3D",
    description:
      "Real, spec-compliant Minecraft Sponge Schematic (.schem) download generated from a VoxelGrid — not a page of its own, a download action.",
    demoHref: null,
    demoLabel: "",
    docHref: "/docs/components/minecraft-export",
    installCmd: "npm install prismarine-nbt",
    componentPath: "lib/minecraft-schematic.ts",
    controlsHint: "Trigger .schem binary export directly from the VoxelTerrain demo",
    dataBadge: "Sponge Schematic v2",
    note: {
      text: "The live download action lives on the",
      href: "/components/voxel-terrain",
      label: "VoxelTerrain demo page",
    },
  },
  {
    name: "FileUpload",
    slug: "file-upload",
    category: "Pipeline & Ops",
    description: "A generic drag-and-drop + click-to-browse target — hands the caller a File[], no upload logic of its own.",
    demoHref: "/components/file-upload",
    demoLabel: "Live demo",
    docHref: "/docs/components/file-upload",
    installCmd: "npx copy components/FileUpload/ # zero runtime dependencies",
    componentPath: "components/FileUpload/",
    controlsHint: "Drag files onto the dropzone or click/press Enter to select local files",
    dataBadge: "Zero-Dep Primitive",
  },
  {
    name: "FileList",
    slug: "file-list",
    category: "Pipeline & Ops",
    description:
      "Given a typed manifest of already-resolved file URLs, renders an icon/label-by-content-type list with a real download link per file.",
    demoHref: "/components/file-list",
    demoLabel: "Live demo",
    docHref: "/docs/components/file-list",
    installCmd: "npx copy components/FileList/ # zero runtime dependencies",
    componentPath: "components/FileList/",
    controlsHint: "Browse typed manifest items and trigger direct file downloads",
    dataBadge: "Sample Manifest",
  },
  {
    name: "ProcessingStatus",
    slug: "processing-status",
    category: "Pipeline & Ops",
    description: "A typed queued/processing/done/error indicator — presentational only, no polling or websocket logic of its own.",
    demoHref: "/components/processing-status",
    demoLabel: "Live demo",
    docHref: "/docs/components/processing-status",
    installCmd: "npx copy components/ProcessingStatus/ # zero runtime dependencies",
    componentPath: "components/ProcessingStatus/",
    controlsHint: "Cycle through queued, processing, done, and error states with progress",
    dataBadge: "State Primitive",
  },
];

export const CATALOG_BY_SLUG: Record<string, ComponentCatalogEntry> = Object.fromEntries(
  COMPONENT_CATALOG.map((c) => [c.slug, c]),
);
