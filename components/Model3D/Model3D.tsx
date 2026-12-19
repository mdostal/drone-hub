"use client";

import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { Canvas, useLoader, useThree } from "@react-three/fiber";
import { Bounds, Html, Line, OrbitControls, useBounds } from "@react-three/drei";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { cx } from "./cx";

// Same decoder CDN drei's useGLTF defaults to -- matching, not introducing a
// second differently-versioned decoder.
const DRACO_DECODER_PATH = "https://www.gstatic.com/draco/versioned/decoders/1.5.5/";
// Module-level singleton, mirroring drei's own useGLTF internals -- avoids
// spinning up a new DRACOLoader (and its Web Worker decode pool) per mount.
let sharedDracoLoader: DRACOLoader | null = null;
function getSharedDracoLoader(): DRACOLoader {
  if (!sharedDracoLoader) {
    sharedDracoLoader = new DRACOLoader();
    sharedDracoLoader.setDecoderPath(DRACO_DECODER_PATH);
  }
  return sharedDracoLoader;
}

/**
 * <Model3D> — CBA's Phase-3 `Model3DViewer`: a `@react-three/fiber` glTF
 * mesh viewer. Loads a single glb/gltf via `useLoader(GLTFLoader, ...)` (see
 * GltfScene's own doc comment for why not drei's `useGLTF`), orbits it with
 * drei's `<OrbitControls>`, and auto-frames it with drei's `<Bounds>` so an
 * arbitrary model (unknown scale/units/origin) isn't tiny/huge/off-center by
 * default — the acceptance criteria's "reasonably framed" requirement. Also
 * ships a real measure tool (click two points on the mesh, see the distance)
 * and an on-canvas controls legend — see the brand-theming-and-viewer-polish
 * epic's model3d-measure-tool-and-legend story / design-discussion.md §3c.
 *
 * DELIBERATELY MINIMAL PROPS (per the original model3d epic's do_not list):
 * `ModelDef` is `{id, url, title}` plus one narrow, additive exception —
 * `unitsPerMeter` (see its own doc comment) — for the measure tool's
 * distance label. Still no scale/position/geo-anchoring *transform* fields;
 * those stay deferred to the land-overlay epic's own type, per the original
 * rationale below.
 *
 * SSR: no server-only APIs are touched at module scope — `@react-three/
 * fiber`'s <Canvas> and `@react-three/drei`'s hooks/components only touch
 * `window`/WebGL once actually rendered (mounted), not on import — but this
 * is still a heavy client-only viewer (WebGL canvas, texture/geometry
 * decoding) and should be mounted the same way every other heavy viewer in
 * this stack is: `next/dynamic(() => import(...), { ssr: false })`.
 */

/** Minimal, deliberately narrow model manifest entry — see the do_not list:
 *  no scale/position/geo-anchoring *transform* fields in this epic. */
export interface ModelDef {
  id: string;
  url: string;
  title: string;
  /** How many raw glTF units equal one real-world meter, for the measure
   *  tool's distance label. Optional and absent by default (including for
   *  the sample duck) — there is no known real-world scale for it, or for
   *  <Model3D> in general, until a real photogrammetry pipeline supplies
   *  one. When absent, distances stay labeled in raw "units"; a future
   *  real-data caller can opt into a "X.XX m" label by setting this. */
  unitsPerMeter?: number;
  /** Whether to fix this model's Draco-decoded winding/normals (see
   *  GltfScene's own doc comment for the full story). Omitted/false → zero
   *  behavior change for every model authored before this field existed
   *  (including the sample duck). Real photogrammetry meshes out of this
   *  project's OpenDroneMap pipeline (obj2gltf conversion + Draco
   *  compression) need this — confirmed live against the real 2806 Prado
   *  reconstruction, which rendered as scattered, near-black fragments
   *  without it.
   *
   *  NOT an axis/orientation correction, despite an earlier version of this
   *  field being named `upAxis` and applying an extra -90° X rotation: that
   *  was wrong. obj2gltf already bakes a Z-up -> Y-up correction into the
   *  exported file's own root-node transform (confirmed live: `gltf.scene`'s
   *  world-space bounding box already has elevation on Y before any rotation
   *  of mine is applied) — adding another rotation on top produced a net
   *  ~180° flip, which is exactly what a real user report described:
   *  "wasn't allowing it to turn and it was aimed at the underside." */
  fixWinding?: boolean;
  /** Optional URL of a second glTF/glb — a low-detail terrain SURFACE
   *  rendered as a base layer beneath this model's own mesh, so real
   *  reconstruction holes in `url`'s mesh (occlusion, insufficient camera
   *  overlap) show real terrain through the gap instead of blank canvas
   *  background — the operator's own "meld the model... fill in and
   *  shadows" framing. Additive/opt-in: omitted (including for the sample
   *  duck) → zero rendering change, exactly as <Model3D> behaved before
   *  this field existed.
   *
   *  Deliberately NOT a generic "second model" slot with its own transform
   *  props (scale/position/etc, same do_not-list rationale as the rest of
   *  this interface) — the terrain asset is expected to already be baked
   *  into the SAME local coordinate frame `url`'s mesh uses (real-world
   *  scale, same UTM-offset + Y-up convention crop-mesh.py established —
   *  see pipeline/scripts/dsm-to-terrain-mesh.py, which bakes exactly that
   *  alignment, including a small downward vertical offset from the
   *  terrain's own true elevation to avoid z-fighting with the mesh above
   *  it) — so it renders correctly with no runtime position/rotation/scale
   *  applied here. */
  terrainUrl?: string;
}

/** Accent color for measure-mode markers/line/label — this epic's design
 *  token (app/globals.css's --color-accent, #e8590c). Hardcoded rather than
 *  read from CSS because these are three.js material colors, not DOM/
 *  Tailwind classes — three.js has no notion of a CSS custom property. Keep
 *  in sync with --color-accent if that token's value ever changes. */
const MEASURE_ACCENT_COLOR = "#e8590c";

/** A pointer gesture only counts as a measure-point "click" if it moves
 *  less than this many screen pixels between pointerdown and pointerup...
 *  see MeasureController's doc comment for the full rationale. */
const CLICK_MAX_MOVEMENT_PX = 6;
/** ...and completes within this many milliseconds — otherwise it's treated
 *  as a drag-to-orbit gesture (or a long press) and ignored for measuring. */
const CLICK_MAX_DURATION_MS = 500;

export interface Model3DProps {
  model: ModelDef;
  /** Fired if the glTF fails to load (bad url, network error, parse error). */
  onLoadError?: (message: string) => void;
  className?: string;
}

/** The actual mesh, loaded via `useLoader(GLTFLoader, ...)` (Suspense-driven
 *  — throws a promise while loading, which the <Suspense> boundary below
 *  catches). Rendered as a `<primitive>` wrapping the parsed scene graph
 *  rather than picking out individual meshes, so this works for arbitrary
 *  glTFs (single mesh or multi-node hierarchy) without assuming a shape.
 *
 *  Deliberately NOT drei's `useGLTF`: that goes through three-stdlib's own
 *  GLTFLoader/DRACOLoader re-implementation, a second, independently
 *  maintained copy of the same loading code. Not the actual cause of the
 *  bug below (confirmed live — swapping loaders alone changed nothing), but
 *  matching lib/maplibre-model-layer.ts's loader stack (the other place
 *  this project loads real photogrammetry glTFs) means one fewer moving
 *  part to account for when debugging either path.
 *
 *  `fixWinding: true` models (see ModelDef's own doc comment) get
 *  `computeVertexNormals()` + `side: THREE.DoubleSide` on every material —
 *  confirmed necessary live against the real, Draco-compressed 2806 Prado
 *  reconstruction, which otherwise rendered as scattered, near-black
 *  fragments. This mesh's Draco-decoded winding renders back-facing from
 *  every angle a plain orbit viewer would use — default FrontSide culling
 *  leaves only the sliver of faces that happen to wind the "right" way
 *  visible (the fragments), and BackSide alone still under-lights it (same
 *  near-black result as the default). DoubleSide's automatic per-fragment
 *  normal flip for back-facing geometry is what actually fixes the
 *  lighting — a plain sign-flip on the computed normals does NOT (confirmed
 *  live: identical near-black result either way), so this isn't a "the
 *  normals point backwards" bug with a one-line sign fix, it's specifically
 *  DoubleSide's front/back-aware shading that's needed.
 *
 *  Deliberately does NOT touch rotation/orientation — see ModelDef.fixWinding's
 *  doc comment for why an earlier version of this wrongly did. */
function GltfScene({
  url,
  fixWinding,
  castsShadow,
  receivesShadow,
  onSceneReady,
}: {
  url: string;
  fixWinding?: boolean;
  /** Whether every real Mesh in this loaded scene graph casts shadows onto
   *  other shadow-receiving surfaces below/around it -- true for the
   *  primary photogrammetry mesh (trees/roof should shadow EACH OTHER and
   *  the terrain surface beneath them, the operator's "real shadows"
   *  request), omitted for the terrain surface (the ground plane itself
   *  doesn't need to cast shadows onto anything). */
  castsShadow?: boolean;
  /** Whether every real Mesh in this loaded scene graph receives shadows
   *  cast by other shadow-casting surfaces -- true for both the primary
   *  mesh (trees/roof shadow each other) and the terrain surface beneath
   *  it (trees/roof shadowing the ground below is the actual "real
   *  shadows" effect this story adds). */
  receivesShadow?: boolean;
  /** Reports the loaded scene graph's root object up to <Model3D>, so the
   *  measure tool's raycaster (which lives outside <Bounds>, see
   *  MeasureController) has something to intersect against. */
  onSceneReady?: (scene: THREE.Object3D) => void;
}) {
  const gltf = useLoader(GLTFLoader, url, (loader) => {
    loader.setDRACOLoader(getSharedDracoLoader());
  });
  useEffect(() => {
    onSceneReady?.(gltf.scene);
  }, [gltf.scene, onSceneReady]);
  useEffect(() => {
    if (!fixWinding) return;
    gltf.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.computeVertexNormals();
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of materials) {
        (mat as THREE.Material).side = THREE.DoubleSide;
      }
    });
  }, [gltf.scene, fixWinding]);
  // Same traverse-every-real-Mesh pattern as the fixWinding effect above --
  // glTFs can be a single mesh or an arbitrary multi-node hierarchy, and
  // castShadow/receiveShadow are per-Mesh three.js flags with no scene-graph
  // inheritance, so every Mesh node needs them set individually.
  useEffect(() => {
    if (!castsShadow && !receivesShadow) return;
    gltf.scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (!mesh.isMesh) return;
      if (castsShadow) mesh.castShadow = true;
      if (receivesShadow) mesh.receiveShadow = true;
    });
  }, [gltf.scene, castsShadow, receivesShadow]);
  return <primitive object={gltf.scene} />;
}

/** Loading-state placeholder shown inside the canvas while the glTF fetch/
 *  decode is in flight (the <Suspense> fallback). A plain mesh, not DOM —
 *  DOM can't be rendered inside a `<Canvas>`'s r3f tree. */
function LoadingPlaceholder() {
  return (
    <mesh>
      <boxGeometry args={[0.4, 0.4, 0.4]} />
      <meshBasicMaterial color="#94a3b8" wireframe />
    </mesh>
  );
}

/** Normalizes whatever an error boundary catches (an `Error`, or anything
 *  else JS lets you `throw`) into a display/report-able string. The one
 *  bit of pure, WebGL-independent logic in this file — everything else
 *  below is JSX composition of Canvas/useGLTF/Bounds/OrbitControls, which
 *  genuinely needs a real WebGL context to exercise. Exported for
 *  Model3D.test.tsx; not part of the component's public API (not
 *  re-exported from index.ts). */
export function toErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

/** A bare {x,y,z} point — deliberately not typed as THREE.Vector3 so this
 *  function (and its unit test) has no three.js/WebGL dependency, matching
 *  this repo's precedent (components/LayerViewer/LayerViewer.tsx's
 *  resolveManifest/buildLayerMapConfig) of pulling pure logic out of
 *  WebGL-only components specifically for jsdom-testability. A real
 *  THREE.Vector3 is structurally compatible (it has x/y/z own properties),
 *  so the component below passes real Vector3 instances into this directly
 *  with no conversion. */
export interface Point3 {
  x: number;
  y: number;
  z: number;
}

/** Euclidean distance between two points, in whatever unit the inputs are
 *  already in (raw glTF units, for the measure tool). Pure and
 *  WebGL-independent — see Model3D.test.tsx for direct unit coverage. Not
 *  part of <Model3D>'s public API (not re-exported from index.ts), same
 *  precedent as `toErrorMessage` above. */
export function distanceBetweenPoints(a: Point3, b: Point3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

/** Formats a raw glTF-unit distance for the measure tool's floating label.
 *  Honestly labeled "units" (not "meters") unless the caller's `ModelDef`
 *  supplies `unitsPerMeter` — see `ModelDef.unitsPerMeter`'s doc comment
 *  for the full rationale (no fabricated real-world precision for the
 *  sample duck, or for <Model3D> in general, until a real photogrammetry
 *  pipeline supplies a known scale). */
export function formatDistance(rawDistance: number, unitsPerMeter?: number): string {
  if (unitsPerMeter && unitsPerMeter > 0) {
    return `${(rawDistance / unitsPerMeter).toFixed(2)} m`;
  }
  return `${rawDistance.toFixed(2)} units`;
}

/** Renders nothing visible — a <Canvas>-level controller that raycasts
 *  genuine clicks (not drags) against the loaded glTF scene while measure
 *  mode is active, and reports the hit point up to <Model3D>'s state.
 *
 *  Listens on the canvas DOM element directly (native pointerdown/pointerup,
 *  not r3f's per-object synthetic pointer events) so the click-vs-drag
 *  threshold is measured in real screen pixels regardless of exactly what
 *  the pointer started over, and — critically — it never calls
 *  stopPropagation/preventDefault, so OrbitControls' own native drag
 *  listeners on that same canvas element are completely unaffected. This is
 *  what keeps "measure mode on" from regressing orbit-drag: dragging still
 *  orbits, only a genuine click places a point. */
function MeasureController({
  active,
  targetRef,
  onPlacePoint,
}: {
  active: boolean;
  targetRef: RefObject<THREE.Object3D | null>;
  onPlacePoint: (point: THREE.Vector3) => void;
}) {
  const { camera, gl, raycaster } = useThree();
  const pointerDownRef = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    const canvasEl = gl.domElement;

    function handlePointerDown(event: PointerEvent) {
      pointerDownRef.current = { x: event.clientX, y: event.clientY, time: performance.now() };
    }

    function handlePointerUp(event: PointerEvent) {
      const down = pointerDownRef.current;
      pointerDownRef.current = null;
      // Always tracked above (regardless of `active`) so toggling measure
      // mode mid-gesture can't leave stale state — but placement itself is
      // gated on `active` here.
      if (!active || !down) return;

      const movedPx = Math.hypot(event.clientX - down.x, event.clientY - down.y);
      const elapsedMs = performance.now() - down.time;
      // Not a genuine click — a drag-to-orbit gesture (or a long press).
      // Ignore it for measuring.
      if (movedPx > CLICK_MAX_MOVEMENT_PX || elapsedMs > CLICK_MAX_DURATION_MS) return;

      const target = targetRef.current;
      if (!target) return;

      const rect = canvasEl.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObject(target, true);
      if (hits.length > 0) {
        onPlacePoint(hits[0].point.clone());
      }
    }

    canvasEl.addEventListener("pointerdown", handlePointerDown);
    canvasEl.addEventListener("pointerup", handlePointerUp);
    return () => {
      canvasEl.removeEventListener("pointerdown", handlePointerDown);
      canvasEl.removeEventListener("pointerup", handlePointerUp);
    };
  }, [active, camera, gl, raycaster, targetRef, onPlacePoint]);

  return null;
}

/** Renders the placed measure-point markers, their connecting line, and the
 *  floating distance label.
 *
 *  Deliberately mounted as a <Canvas>-level SIBLING of <Bounds> in
 *  <Model3D> below — never as its child. This is the story's critical,
 *  grill-flagged constraint: `<Bounds fit clip observe margin={1.2}>`
 *  recomputes the camera fit from the bounding box of everything it wraps,
 *  so measure geometry placed *inside* it would grow that box with every
 *  new point and risk an unwanted camera re-frame/zoom mid-measurement.
 *  `<Bounds>`'s own wrapping `<group>` applies no transform of its own
 *  (confirmed by reading node_modules/@react-three/drei/core/Bounds.js —
 *  it only moves the camera, never repositions its children), so world-space
 *  points captured by raycasting the mesh *inside* `<Bounds>` still line up
 *  correctly with markers rendered *outside* it — no coordinate conversion
 *  needed between the two. */
function MeasureOverlay({
  points,
  markerRadius,
  unitsPerMeter,
}: {
  points: THREE.Vector3[];
  markerRadius: number;
  unitsPerMeter?: number;
}) {
  return (
    <>
      {points.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[markerRadius, 16, 16]} />
          <meshBasicMaterial color={MEASURE_ACCENT_COLOR} />
        </mesh>
      ))}
      {points.length === 2 && (
        <>
          <Line points={[points[0], points[1]]} color={MEASURE_ACCENT_COLOR} lineWidth={2} />
          <Html position={points[0].clone().add(points[1]).multiplyScalar(0.5)} center>
            <div className="pointer-events-none rounded-md border border-border bg-surface/90 px-2 py-1 text-xs font-medium whitespace-nowrap text-accent shadow-lg">
              {formatDistance(distanceBetweenPoints(points[0], points[1]), unitsPerMeter)}
            </div>
          </Html>
        </>
      )}
    </>
  );
}

/** Catches glTF load/parse failures (bad url, 404, malformed file) that
 *  `useGLTF`'s Suspense-throw doesn't cover — Suspense only handles the
 *  pending-promise case, not the rejected one. Without this, a bad url
 *  would unmount the whole viewer with an uncaught error instead of a
 *  contained, reportable failure. Class component because error boundaries
 *  have no hook equivalent. */
class ModelErrorBoundary extends Component<
  { onError?: (message: string) => void; children: ReactNode },
  { message: string | null }
> {
  state = { message: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { message: toErrorMessage(error) };
  }

  componentDidCatch(error: unknown) {
    this.props.onError?.(toErrorMessage(error));
  }

  render() {
    if (this.state.message) return null;
    return this.props.children;
  }
}

/** Sets the default camera position/target once the real loaded mesh's
 *  bounding box is known — rendered as a child of <Bounds> (needs its
 *  React context, see drei's useBounds) as a sibling of <GltfScene>.
 *
 *  Why this exists instead of just picking a `camera={{ position: [...] }}`
 *  prop on <Canvas>: <Bounds fit>'s own auto-fit (drei's Bounds.js
 *  `reset()`) computes viewing DIRECTION as
 *  `camera.position.clone().sub(center).normalize()` — i.e. relative to
 *  ORIGIN, not relative to the mesh's own bounding-box center. For a mesh
 *  whose real center is far from the origin (confirmed empirically for
 *  this sample — its center sits tens/hundreds of units out, not near
 *  [0,0,0]), that direction ends up dominated by `-center` almost
 *  regardless of what small initial `camera.position` is chosen, making
 *  the "default angle" effectively uncontrollable via that prop. This
 *  component sidesteps the whole issue by computing camera position
 *  explicitly relative to the mesh's ACTUAL center, once real geometry
 *  (not an empty placeholder box) is loaded. <Bounds clip observe> (no
 *  `fit`) is still used for near/far-plane clipping and for the
 *  imperative `refresh()` call this component makes, which primes
 *  Bounds' own internal state — just not for the auto camera-fit. */
function DefaultViewSetter({ box }: { box: THREE.Box3 | null }) {
  const boundsApi = useBounds();
  useEffect(() => {
    if (!box || box.isEmpty()) return;
    const center = box.getCenter(new THREE.Vector3());
    const radius = box.getSize(new THREE.Vector3()).length() / 2;
    // A low, oblique elevation — a real-estate-style aerial hero angle
    // (roof + some facade + surrounding trees/yard all read at once)
    // rather than a near-top-down survey view. 45° azimuth gives a
    // diagonal 3/4 view instead of looking straight down one axis.
    const azimuth = Math.PI / 4;
    const elevation = THREE.MathUtils.degToRad(30);
    const distance = radius * 2.4;
    const offset = new THREE.Vector3(
      Math.cos(elevation) * Math.cos(azimuth),
      Math.sin(elevation),
      Math.cos(elevation) * Math.sin(azimuth),
    ).multiplyScalar(distance);
    boundsApi.refresh(box).moveTo(center.clone().add(offset)).lookAt({ target: center });
  }, [box, boundsApi]);
  return null;
}

/** The scene's primary directional light -- the "sun" -- chosen as the
 *  strongest/most-overhead of the three fixed directionalLights below
 *  (position `[3, 12, 4]`, intensity `2`: the highest Y position and the
 *  highest intensity of the three, i.e. the closest thing this scene has to
 *  an overhead sun; the other two, intensity 1.6 and 0.8, stay flat
 *  non-shadow-casting fill lights). Set `castShadow` on this one and tune
 *  its shadow camera here rather than on a plain `<directionalLight>` JSX
 *  tag because a *correct* shadow camera needs repositioning relative to
 *  the mesh's REAL bounding-box center, not world origin -- same root
 *  reason `<DefaultViewSetter>` above computes camera position from `box`
 *  instead of using a static `<Canvas camera>` prop: this scene's real
 *  center can sit tens/hundreds of units from `[0,0,0]` (confirmed
 *  empirically, see `<DefaultViewSetter>`'s doc comment), and a directional
 *  light's shadow camera is a literal, finite-frustum orthographic camera
 *  sitting at `light.position` looking at `light.target.position` (default
 *  target: world origin) -- left at the origin-relative default, that
 *  camera would end up nowhere near the real geometry it needs to shadow.
 *
 *  The *lighting angle* itself doesn't need this (three.js directional
 *  lights simulate parallel rays from `position - target`, so translating
 *  both by the same amount changes nothing about the visible lighting
 *  direction) -- only the shadow camera's placement and frustum size do.
 *  So: re-anchor the light to the real box's center along the SAME
 *  direction the original fixed `[3, 12, 4]` position implied (preserving
 *  the original lighting angle), then size the orthographic frustum to the
 *  box's own bounding-sphere radius (the same `getSize().length() / 2`
 *  measure `<DefaultViewSetter>` already uses for its camera-distance math)
 *  -- tight enough to not waste shadow-map resolution on empty space, wide
 *  enough that shadows near the edge of the scene aren't clipped. */
function ShadowLight({ box }: { box: THREE.Box3 | null }) {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const targetRef = useRef<THREE.Object3D>(null);

  useEffect(() => {
    const light = lightRef.current;
    const target = targetRef.current;
    if (!light || !target || !box || box.isEmpty()) return;

    const center = box.getCenter(new THREE.Vector3());
    // Bounding-sphere radius -- same measure <DefaultViewSetter> uses for
    // its own camera-distance math, reused here for consistency.
    const radius = box.getSize(new THREE.Vector3()).length() / 2;

    // The original fixed light's direction, preserved -- just re-anchored
    // to the real box center instead of the origin, and pushed out to
    // `radius * 3` so the whole bounding sphere sits comfortably between
    // the shadow camera's near and far planes below.
    const direction = new THREE.Vector3(3, 12, 4).normalize();
    light.position.copy(center).addScaledVector(direction, radius * 3);
    target.position.copy(center);
    light.target = target;

    // Orthographic shadow-camera frustum: +15% margin around the bounding
    // sphere's radius on every side -- covers the real scene with a little
    // breathing room, not a generic oversized box. Near/far bracket the
    // sphere as seen from a light sitting `radius * 3` out: closest possible
    // point on the sphere is `radius * 2` away, farthest is `radius * 4`;
    // near/far give margin on both sides of that range.
    const frustumSize = radius * 1.15;
    light.shadow.camera.left = -frustumSize;
    light.shadow.camera.right = frustumSize;
    light.shadow.camera.top = frustumSize;
    light.shadow.camera.bottom = -frustumSize;
    light.shadow.camera.near = radius * 1.5;
    light.shadow.camera.far = radius * 5;
    light.shadow.camera.updateProjectionMatrix();
  }, [box]);

  return (
    <>
      <directionalLight
        ref={lightRef}
        position={[3, 12, 4]}
        intensity={2}
        castShadow
        // 2048x2048 -- real shadow definition for a demo page without going
        // maxed-out/wasteful; tuned against the real bounding-box frustum
        // above rather than a generic default so this resolution actually
        // lands on the scene instead of being spread across empty space.
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      {/* The light's shadow-camera look-at target -- a plain, invisible
          Object3D positioned at the real box's center above. Rendered as a
          sibling (not nested inside the light) so its `position` prop is
          world-space directly, matching `center`'s own world coordinates
          with no parent-transform conversion needed. */}
      <object3D ref={targetRef} />
    </>
  );
}

export function Model3D({ model, onLoadError, className }: Model3DProps) {
  const sceneRef = useRef<THREE.Object3D | null>(null);
  const [measureMode, setMeasureMode] = useState(false);
  const [points, setPoints] = useState<THREE.Vector3[]>([]);
  const [markerRadius, setMarkerRadius] = useState(0.02);
  // Feeds <DefaultViewSetter> — see its own doc comment for why the
  // default camera angle is set explicitly from this real box instead of
  // via <Bounds fit>'s own auto-fit.
  const [sceneBox, setSceneBox] = useState<THREE.Box3 | null>(null);

  const handleSceneReady = useCallback((scene: THREE.Object3D) => {
    sceneRef.current = scene;
    // Scale the marker size to the loaded model's own bounding-box
    // diagonal so it reads sensibly whether the glTF is duck-scale (tens
    // of units) or a future real photogrammetry mesh at a totally
    // different scale — a fixed radius would be invisible on one and
    // comically large on the other.
    const box = new THREE.Box3().setFromObject(scene);
    const diagonal = box.isEmpty() ? 0 : box.getSize(new THREE.Vector3()).length();
    setMarkerRadius(diagonal > 0 ? diagonal * 0.01 : 0.02);
    setSceneBox(box);
  }, []);

  const handlePlacePoint = useCallback((point: THREE.Vector3) => {
    // Two points placed: draw the segment + label (MeasureOverlay above).
    // A third click (this branch, once `prev.length` is already 2) clears
    // the old measurement and starts a fresh one at the new point, per this
    // story's chosen Clear behavior (documented on the "Clear measurement"
    // button below too, which does the same reset explicitly/on demand).
    setPoints((prev) => (prev.length >= 2 ? [point] : [...prev, point]));
  }, []);

  const handleToggleMeasure = useCallback(() => {
    setMeasureMode((prev) => !prev);
  }, []);

  const handleClearMeasurement = useCallback(() => setPoints([]), []);

  return (
    <div className={cx("relative h-full w-full", className)} aria-label={model.title}>
      <Canvas
        // Just a transient starting point before the mesh loads —
        // <DefaultViewSetter> (inside <Bounds> below) takes over and sets
        // the real default angle explicitly once the mesh's actual
        // bounding box is known. See that component's doc comment for why
        // <Bounds fit>'s own auto-fit can't be steered via this prop alone.
        camera={{ position: [3, 3, 3], fov: 50, near: 0.01, far: 1000 }}
        gl={{ preserveDrawingBuffer: true, logarithmicDepthBuffer: true }}
        // Enables three.js's shadow-map renderer -- without this, castShadow/
        // receiveShadow on lights and meshes below are silently no-ops.
        shadows
      >
        <ambientLight intensity={2.6} />
        {/* The primary/"sun" light -- see ShadowLight's own doc comment for
            why this replaces a plain <directionalLight position={[3, 12, 4]}
            intensity={2}> instead of just adding `castShadow` to one. */}
        <ShadowLight box={sceneBox} />
        <directionalLight position={[-6, 8, -4]} intensity={1.6} />
        <directionalLight position={[0, -8, 0]} intensity={0.8} />
        <ModelErrorBoundary onError={onLoadError}>
          <Suspense fallback={<LoadingPlaceholder />}>
            {/* Deliberately no `fit` here — <DefaultViewSetter> (below,
                inside <Bounds> for useBounds() access) sets the default
                camera position/target explicitly instead; see its doc
                comment for why <Bounds fit>'s own auto-fit direction math
                can't be steered for this mesh. clip: push the camera's
                near/far planes to the mesh's bounds so it isn't clipped.
                observe: re-refresh/re-clip if the mesh's own bounds change
                later (e.g. a swapped `model.url` — <DefaultViewSetter>
                separately re-fires on the new sceneBox via its own effect,
                so a model swap still repositions the camera too). margin:
                a little breathing room around the mesh rather than a tight
                crop. Measure geometry deliberately does NOT live inside
                here — see MeasureOverlay's doc comment. */}
            <Bounds clip observe margin={1.2}>
              <GltfScene
                url={model.url}
                fixWinding={model.fixWinding}
                // The primary mesh both casts (trees/roof shadow each other
                // AND the terrain surface below them) and receives (they
                // can shadow each other) shadows -- see GltfScene's own
                // prop doc comments.
                castsShadow
                receivesShadow
                onSceneReady={handleSceneReady}
              />
              {/* Terrain surface, rendered beneath the mesh above — see
                  ModelDef.terrainUrl's own doc comment. Deliberately does
                  NOT pass onSceneReady: <DefaultViewSetter>'s camera
                  framing and MeasureController's raycast target both stay
                  scoped to the photogrammetry mesh alone (`sceneBox`/
                  `sceneRef` are only ever set from the primary GltfScene's
                  onSceneReady above), not enlarged/confused by the terrain
                  plane's own extent — a rendering-only addition. Still a
                  sibling INSIDE <Bounds> (not outside, unlike
                  MeasureOverlay) so its geometry still contributes to
                  <Bounds clip>'s near/far-plane computation, same reasoning
                  as GltfScene above.

                  receivesShadow (not castsShadow): the ground plane itself
                  doesn't need to cast a shadow onto anything -- it's the
                  surface trees/roof from the mesh above shadow ONTO, the
                  "real shadows" effect this story adds. */}
              {model.terrainUrl && <GltfScene url={model.terrainUrl} receivesShadow />}
              <DefaultViewSetter box={sceneBox} />
            </Bounds>
          </Suspense>
        </ModelErrorBoundary>
        {/* makeDefault registers this as the r3f store's active controls
            instance, which is what <Bounds>'s internal moveTo/lookAt camera
            animation (driven through useThree().controls) targets — without
            it, Bounds' auto-fit and OrbitControls silently fight over the
            camera instead of cooperating. */}
        <OrbitControls makeDefault />
        {/* <Canvas>-level siblings of <Bounds>, not children of it — see
            MeasureController's/MeasureOverlay's own doc comments for why. */}
        <MeasureController active={measureMode} targetRef={sceneRef} onPlacePoint={handlePlacePoint} />
        <MeasureOverlay points={points} markerRadius={markerRadius} unitsPerMeter={model.unitsPerMeter} />
      </Canvas>

      {/* Controls legend — a small fixed-corner HTML panel absolutely
          positioned within this component's own container (not a separate
          page element), themed via this epic's design tokens
          (bg-surface/border-border/text-foreground/text-accent from
          app/globals.css). Outer layer is pointer-events-none so it only
          intercepts clicks over the panel itself, leaving the rest of the
          canvas free for orbit/measure clicks. */}
      <div className="pointer-events-none absolute inset-0">
        <div className="pointer-events-auto absolute top-3 right-3 flex w-44 max-w-[calc(100%-1.5rem)] flex-col sm:w-56 gap-2 rounded-xl border border-border bg-surface/90 p-3 text-xs text-foreground shadow-lg backdrop-blur">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium">Controls</span>
            <button
              type="button"
              onClick={handleToggleMeasure}
              aria-pressed={measureMode}
              className={cx(
                "rounded-full border px-2 py-1 text-[11px] font-medium transition-colors",
                measureMode
                  ? "border-accent-solid bg-accent-solid text-white"
                  : "border-border text-foreground hover:border-accent hover:text-accent",
              )}
            >
              {measureMode ? "Measure: On" : "Measure"}
            </button>
          </div>
          <ul className="flex flex-col gap-1 text-muted">
            <li>Drag to orbit</li>
            <li>Scroll to zoom</li>
            {measureMode ? (
              <>
                <li className="text-accent">Click two points to measure</li>
                <li>
                  <button
                    type="button"
                    onClick={handleClearMeasurement}
                    disabled={points.length === 0}
                    className="text-foreground underline decoration-dotted underline-offset-2 disabled:cursor-not-allowed disabled:text-muted disabled:no-underline"
                  >
                    Clear measurement
                  </button>
                </li>
              </>
            ) : (
              <li>Toggle Measure to place points</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
