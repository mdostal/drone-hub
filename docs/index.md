---
title: Drone Hub — React Component Framework for Drone Property Intelligence
hide:
  - navigation
  - toc
---

<div class="dh-wrap">

  <!-- 1. HERO -->
  <section class="dh-hero" aria-label="Introduction">
    <div>
      <span class="dh-eyebrow">OWN THE VIEWER · BUY ONLY COMPUTE · MIT</span>
      <div class="dh-hero-brand">
        <img src="assets/logo.svg" alt="Drone Hub logo" width="44" height="44" />
        <h1 class="dh-hero-title">Drone Hub</h1>
      </div>
      <p class="dh-hero-lead">
        Drop-in React components for teams building drone mapping, 3D mesh inspection, interior walkthroughs, and Minecraft terrain tools — copy-paste into your Next.js app with zero vendor lock-in.
      </p>
      <div class="dh-actions">
        <a class="dh-btn-primary" href="https://tools.mdostal.com/framework">Explore Live Demos</a>
        <a class="dh-btn-secondary" href="quickstart/">Install &amp; Quickstart</a>
        <a class="dh-btn-secondary" href="https://github.com/mdostal/drone-hub">View on GitHub</a>
      </div>
      <div class="dh-stat-row" aria-label="Framework highlights">
        <div class="dh-stat"><strong data-roll-from="00">14</strong><span>Components</span></div>
        <div class="dh-stat"><strong>MIT</strong><span>Copy-paste React</span></div>
        <div class="dh-stat"><strong>0 SaaS</strong><span>100% Client-side</span></div>
      </div>
    </div>

    <div class="dh-schematic" aria-hidden="true">
      <svg viewBox="0 0 360 225" fill="none">
        <defs>
          <pattern id="pg-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="var(--dh-border)" stroke-width="0.65" />
          </pattern>
        </defs>
        <rect width="360" height="225" rx="10" fill="url(#pg-grid)" />
        <path d="M52 156 L180 202 L308 156 L180 110 Z" fill="var(--dh-raised)" stroke="var(--dh-border)" stroke-width="1.5" />
        <path d="M52 122 L180 168 L308 122 L180 76 Z" fill="var(--dh-secondary)" fill-opacity="0.18" stroke="var(--dh-secondary)" stroke-width="1.6" />
        <path d="M52 88 L180 134 L308 88 L180 42 Z" fill="var(--dh-accent)" fill-opacity="0.2" stroke="var(--dh-accent)" stroke-width="1.8" />
        <path d="M158 80 L180 90 L202 80 L180 70 Z" fill="var(--dh-accent)" />
        <path d="M158 80 L180 90 V104 L158 94 Z" fill="var(--dh-accent-solid)" />
        <path d="M202 80 L180 90 V104 L202 94 Z" fill="var(--dh-accent-hover)" />
        <path d="M180 24 L126 88 M180 24 L234 88" stroke="var(--dh-accent)" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8" />
        <circle cx="180" cy="24" r="5" fill="var(--dh-accent)" />
        <circle cx="180" cy="24" r="10" stroke="var(--dh-accent)" stroke-width="1.2" opacity="0.5" />
        <text x="16" y="26" fill="var(--dh-muted)" font-size="10" font-family="JetBrains Mono, monospace">ORTHO · 3D MESH · VOXEL</text>
        <text x="16" y="212" fill="var(--dh-muted)" font-size="10" font-family="JetBrains Mono, monospace">34.8924° N  111.7418° W</text>
        <text x="236" y="212" fill="var(--dh-secondary)" font-size="10" font-family="JetBrains Mono, monospace">MAPLIBRE · R3F</text>
      </svg>
    </div>
  </section>

  <nav class="dh-jump" aria-label="On this page">
    <a href="#components">Components</a>
    <a href="#architecture">Architecture</a>
    <a href="#quickstart">60-second install</a>
  </nav>

  <!-- 2. INTERACTIVE COMPONENT PREVIEW -->
  <section id="preview" aria-label="Interactive Component Preview" data-reveal>
    <div class="dh-section-head">
      <h2>Interactive Component Preview</h2>
      <p class="dh-section-sub">Use tabs or Left/Right arrow keys to inspect the 5 flagship viewers.</p>
    </div>

    <div class="dh-tabs" role="tablist" aria-label="Flagship components">
      <button class="dh-tab" role="tab" id="tab-layer" data-tab="LayerViewer" aria-selected="true" aria-controls="panel-layer" tabindex="0">LayerViewer</button>
      <button class="dh-tab" role="tab" id="tab-model" data-tab="Model3D" aria-selected="false" aria-controls="panel-model" tabindex="-1">Model3D</button>
      <button class="dh-tab" role="tab" id="tab-overlay" data-tab="LandOverlay" aria-selected="false" aria-controls="panel-overlay" tabindex="-1">LandOverlay</button>
      <button class="dh-tab" role="tab" id="tab-voxel" data-tab="VoxelTerrain" aria-selected="false" aria-controls="panel-voxel" tabindex="-1">VoxelTerrain</button>
      <button class="dh-tab" role="tab" id="tab-tour" data-tab="VideoTour" aria-selected="false" aria-controls="panel-tour" tabindex="-1">VideoTour</button>
    </div>

    <div class="dh-panel" role="tabpanel" id="panel-layer" aria-labelledby="tab-layer">
      <div>
        <h3 style="margin-top:0;">Georeferenced Map Layer Viewer</h3>
        <p style="color:var(--dh-muted);font-size:0.88rem;">Drape Cloud-Optimized GeoTIFF orthomosaics, LiDAR hillshades, and parcel boundaries over a MapLibre satellite map with opacity sliders, swipe-compare, GPS alignment, and measurements.</p>
        <div class="dh-actions">
          <a class="dh-btn-primary" href="https://tools.mdostal.com/framework/components/layer-viewer">Open LayerViewer Demo</a>
          <a class="dh-btn-secondary" href="components/layer-viewer/">Read Spec</a>
        </div>
      </div>
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>LayerViewer.tsx</span>
          <button type="button" class="dh-copy-btn" data-copy="code-layer">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-layer">import { LayerViewer, LayerControl } from "@/components/LayerViewer";

&lt;LayerViewer
  ref={viewerRef}
  manifest="/sample-parcel/layers.json"
  onLayersChange={setLayers}
/&gt;</code></pre>
      </div>
    </div>

    <div class="dh-panel" role="tabpanel" id="panel-model" aria-labelledby="tab-model" hidden>
      <div>
        <h3 style="margin-top:0;">Lazy-Loaded 3D Mesh &amp; Measure Viewer</h3>
        <p style="color:var(--dh-muted);font-size:0.88rem;">Render Draco-compressed glTF photogrammetry reconstructions over a terrain floor in React Three Fiber — loads WebGL on click so initial paint stays instant.</p>
        <div class="dh-actions">
          <a class="dh-btn-primary" href="https://tools.mdostal.com/framework/components/model3d">Open Model3D Demo</a>
          <a class="dh-btn-secondary" href="components/model3d/">Read Spec</a>
        </div>
      </div>
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>Model3D.tsx</span>
          <button type="button" class="dh-copy-btn" data-copy="code-model">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-model">import { Model3D } from "@/components/Model3D";

&lt;Model3D
  model={{
    id: "ridge-parcel",
    url: "/sample-parcel/mesh.glb",
    terrainUrl: "/sample-parcel/terrain.glb",
  }}
/&gt;</code></pre>
      </div>
    </div>

    <div class="dh-panel" role="tabpanel" id="panel-overlay" aria-labelledby="tab-overlay" hidden>
      <div>
        <h3 style="margin-top:0;">Geo-Anchored 3D Models on MapLibre</h3>
        <p style="color:var(--dh-muted);font-size:0.88rem;">Composite Three.js glTF structures directly onto a pitched MapLibre GL map at real WGS-84 latitude, longitude, and altitude alongside orthomosaic layers.</p>
        <div class="dh-actions">
          <a class="dh-btn-primary" href="https://tools.mdostal.com/framework/components/land-overlay">Open LandOverlay Demo</a>
          <a class="dh-btn-secondary" href="components/land-overlay/">Read Spec</a>
        </div>
      </div>
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>LandOverlay.tsx</span>
          <button type="button" class="dh-copy-btn" data-copy="code-overlay">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-overlay">&lt;LayerViewer
  manifest="/sample-parcel/layers.json"
  models={[{
    id: "structure",
    url: "/sample-parcel/model.glb",
    lat: 34.8924, lon: -111.7418, altitudeMeters: 0,
  }]}
/&gt;</code></pre>
      </div>
    </div>

    <div class="dh-panel" role="tabpanel" id="panel-voxel" aria-labelledby="tab-voxel" hidden>
      <div>
        <h3 style="margin-top:0;">Minecraft Voxel Terrain &amp; .schem Export</h3>
        <p style="color:var(--dh-muted);font-size:0.88rem;">Turn elevation heightmaps into instanced voxel terrain with lazy WebGL startup and one-click Sponge Schematic (<code>.schem</code>) export for WorldEdit.</p>
        <div class="dh-actions">
          <a class="dh-btn-primary" href="https://tools.mdostal.com/framework/components/voxel-terrain">Open VoxelTerrain Demo</a>
          <a class="dh-btn-secondary" href="components/voxel-terrain/">Read Spec</a>
        </div>
      </div>
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>VoxelTerrain.tsx</span>
          <button type="button" class="dh-copy-btn" data-copy="code-voxel">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-voxel">import { VoxelTerrain } from "@/components/VoxelTerrain";
import { buildSchematicBytes } from "@/lib/minecraft-schematic";

&lt;VoxelTerrain grid={sampleVoxelGrid} /&gt;</code></pre>
      </div>
    </div>

    <div class="dh-panel" role="tabpanel" id="panel-tour" aria-labelledby="tab-tour" hidden>
      <div>
        <h3 style="margin-top:0;">Floor-Plan Linked Video Walkthroughs</h3>
        <p style="color:var(--dh-muted);font-size:0.88rem;">Step visitors room-to-room through doorway-linked video clips synchronized with a responsive interactive floor-plan minimap and playback speed controls.</p>
        <div class="dh-actions">
          <a class="dh-btn-primary" href="https://tools.mdostal.com/framework/components/video-tour">Open VideoTour Demo</a>
          <a class="dh-btn-secondary" href="components/video-tour/">Read Spec</a>
        </div>
      </div>
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>VideoTour.tsx</span>
          <button type="button" class="dh-copy-btn" data-copy="code-tour">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-tour">import { VideoTour } from "@/components/VideoTour";

&lt;VideoTour manifest="/sample-tour/tour.json" /&gt;</code></pre>
      </div>
    </div>
  </section>

  <!-- 3. ALL 14 SHIPPED COMPONENTS (COMPACT SCANNABLE MATRIX) -->
  <section id="components" aria-label="All 14 shipped components" data-reveal>
    <div class="dh-section-head">
      <h2>All 14 Shipped Components</h2>
      <p class="dh-section-sub">Every viewer and primitive in <code>@dostal/framework</code> — zero hidden modules.</p>
    </div>

    <div class="dh-matrix-wrap">
      <table class="dh-matrix">
        <thead>
          <tr>
            <th>Component</th>
            <th>Category</th>
            <th>What It Does</th>
            <th>Peer Deps</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>LayerViewer</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>COG ortho, hillshade, and parcel overlays with swipe compare, GPS align, and measurement.</td><td><code>maplibre-gl</code></td></tr>
          <tr><td>Model3D</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>Lazy-loaded glTF/mesh viewer with orbit presets and two-point metric measurement.</td><td><code>three · r3f</code></td></tr>
          <tr><td>LandOverlay</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>Geo-anchored Three.js 3D models composited directly onto MapLibre at WGS-84 coordinates.</td><td><code>maplibre · three</code></td></tr>
          <tr><td>VoxelTerrain</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>Height-banded Minecraft-style voxel terrain renderer with lazy WebGL startup.</td><td><code>three · r3f</code></td></tr>
          <tr><td>MinecraftExport</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>Binary Sponge Schematic v2 (<code>.schem</code>) generator for WorldEdit and Minecraft servers.</td><td><code>prismarine-nbt</code></td></tr>
          <tr><td>ContentEngine</td><td><span class="dh-pill">Spatial &amp; 3D</span></td><td>Composed property page uniting VoxelTerrain, engineering notes, and flight telemetry.</td><td><code>r3f · markdown</code></td></tr>
          <tr><td>VideoTour</td><td><span class="dh-pill">Video &amp; Media</span></td><td>Doorway-linked video walkthrough synced with an interactive floor-plan minimap.</td><td><code>lucide-react</code></td></tr>
          <tr><td>VideoAnnotator</td><td><span class="dh-pill">Video &amp; Media</span></td><td>Frame scrubber and zoomable canvas for pins, boxes, labels, and PNG frame export.</td><td><code>lucide-react</code></td></tr>
          <tr><td>TourBuilder</td><td><span class="dh-pill">Video &amp; Media</span></td><td>Visual floor-plan authoring studio that exports validated <code>tour.json</code> manifests.</td><td><code>lucide-react</code></td></tr>
          <tr><td>Gallery</td><td><span class="dh-pill">Video &amp; Media</span></td><td>Keyboard-accessible photo carousel with swipe gestures and dot indicators.</td><td><code>embla-carousel</code></td></tr>
          <tr><td>FlightCoverageAnalyzer</td><td><span class="dh-pill">Pipeline &amp; Ops</span></td><td>Judges nadir drone GPS logs for photogrammetric overlap with PASS/WARN/FAIL verdicts.</td><td><code>@turf/turf</code></td></tr>
          <tr><td>FileUpload</td><td><span class="dh-pill">Pipeline &amp; Ops</span></td><td>Accessible drag-and-drop and click-to-browse file picker primitive.</td><td>Zero deps</td></tr>
          <tr><td>FileList</td><td><span class="dh-pill">Pipeline &amp; Ops</span></td><td>Typed manifest download list with content-type icons and direct download links.</td><td>Zero deps</td></tr>
          <tr><td>ProcessingStatus</td><td><span class="dh-pill">Pipeline &amp; Ops</span></td><td>Accessible queued / processing / done / error status and progress indicator.</td><td>Zero deps</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <!-- 4. ARCHITECTURE & SECURITY BOUNDARY -->
  <section id="architecture" aria-label="Architecture and Security Boundary" data-reveal>
    <div class="dh-section-head">
      <h2>Architecture &amp; Security Boundary</h2>
      <p class="dh-section-sub">Own the client viewer; run photogrammetry wherever compute is cheapest.</p>
    </div>

    <div class="dh-arch-grid">
      <div class="dh-arch-step">
        <span class="dh-arch-num">Step 01 · Static Assets</span>
        <h3>Process Anywhere</h3>
        <p>Generate COGs, glTF meshes, and telemetry logs offline via OpenDroneMap, GDAL, or PDAL and host on your own bucket or CDN.</p>
      </div>
      <div class="dh-arch-step">
        <span class="dh-arch-num">Step 02 · Client Runtime</span>
        <h3>Zero Backend Lock-In</h3>
        <p>Every viewer runs 100% client-side in React 19 + Next.js 15 with lazy WebGL gates and no proprietary telemetry or auth wall.</p>
      </div>
      <div class="dh-arch-step">
        <span class="dh-arch-num">Step 03 · Ownership</span>
        <h3>MIT Copy-Paste Source</h3>
        <p>Drop only the components you need into your codebase. Keep full control over auth, storage permissions, and branding.</p>
      </div>
    </div>
  </section>

  <!-- 5. 60-SECOND INSTALL & QUICKSTART -->
  <section id="quickstart" aria-label="Install and Quickstart" data-reveal>
    <div class="dh-section-head">
      <h2>60-Second Install</h2>
      <p class="dh-section-sub">Clone the live showcase or copy individual components straight into your app.</p>
    </div>

    <div class="dh-quick-grid">
      <div class="dh-code-wrap">
        <div class="dh-code-head">
          <span>Terminal · Local Showcase</span>
          <button type="button" class="dh-copy-btn" data-copy="code-install">Copy</button>
        </div>
        <pre class="dh-code"><code id="code-install">git clone https://github.com/mdostal/drone-hub
cd drone-hub
npm install
npm run dev
# Live gallery at http://localhost:3000/framework</code></pre>
      </div>

      <div class="dh-trust-box">
        <ul class="dh-trust-list">
          <li><strong>Stack:</strong> Next.js 15, React 19, Tailwind v4, TypeScript.</li>
          <li><strong>License:</strong> MIT — free for commercial and open-source apps.</li>
          <li><strong>Sample Data:</strong> Public, ungated sample assets only.</li>
        </ul>
        <div class="dh-actions" style="margin-top:0;">
          <a class="dh-btn-primary" href="quickstart/">Full Install Guide</a>
        </div>
      </div>
    </div>
  </section>

</div>
