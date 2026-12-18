# Install & Quickstart

Drone Hub follows the **shadcn copy-paste model**: you clone or copy only the React components you want directly into your Next.js or React app, install only their peer dependencies, and own 100% of the viewer code under the MIT license.

## 1. Run the Live Showcase Locally

```bash
git clone https://github.com/mdostal/drone-hub
cd drone-hub
npm install
npm run dev
```

Open `http://localhost:3000/framework` to explore all 14 components, interactive demos, and copy-paste usage snippets.

## 2. Copy Any Component Into Your App

| Component Family | Copy Path | Peer Dependencies |
|---|---|---|
| **LayerViewer / LandOverlay** | `components/LayerViewer/` | `npm install maplibre-gl @geomatico/maplibre-cog-protocol @turf/turf` |
| **Model3D / VoxelTerrain** | `components/Model3D/`, `components/VoxelTerrain/` | `npm install three @react-three/fiber @react-three/drei` |
| **MinecraftExport** | `lib/minecraft-schematic.ts` | `npm install prismarine-nbt` |
| **VideoTour / VideoAnnotator / TourBuilder** | `components/VideoTour/` (etc.) | `npm install lucide-react` |
| **Gallery** | `components/Gallery/` | `npm install embla-carousel-react` |
| **FlightCoverageAnalyzer** | `components/FlightCoverageAnalyzer/` | `npm install @turf/turf` |
| **FileUpload / FileList / ProcessingStatus** | `components/FileUpload/` (etc.) | Zero runtime dependencies |

## 3. Mount a Component

```tsx
import { LayerViewer } from "@/components/LayerViewer";

export function ParcelMap() {
  return <LayerViewer manifest="/sample-parcel/layers.json" />;
}
```

## Security & Runtime Boundary

- **100% browser-rendered:** All viewers run client-side against static GeoTIFF, glTF/GLB, JSON, or MP4 assets served from your own CDN or object storage.
- **No vendor lock-in or telemetry:** No proprietary SaaS backend, API key requirement, or auth wall is bundled in the framework.
- **Public sample data only:** All showcase demos use synthetic or rights-cleared public sample assets.
