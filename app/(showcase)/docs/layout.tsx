import type { ReactNode } from "react";
import { DocsSidebar } from "@/components/showcase";
import type { DocsSidebarSection } from "@/components/showcase";

const DOCS_SECTIONS: DocsSidebarSection[] = [
  {
    title: "Get Started",
    items: [{ name: "Introduction", href: "/docs" }],
  },
  {
    title: "Components",
    items: [
      { name: "VideoTour", href: "/docs/components/video-tour" },
      { name: "VideoAnnotator", href: "/docs/components/video-annotator" },
      { name: "LayerViewer", href: "/docs/components/layer-viewer" },
      { name: "Model3D", href: "/docs/components/model3d" },
      { name: "LandOverlay", href: "/docs/components/land-overlay" },
      { name: "VoxelTerrain", href: "/docs/components/voxel-terrain" },
      { name: "ContentEngine", href: "/docs/components/content-engine" },
      { name: "MinecraftExport", href: "/docs/components/minecraft-export" },
      { name: "FileUpload", href: "/docs/components/file-upload" },
      { name: "FileList", href: "/docs/components/file-list" },
      { name: "ProcessingStatus", href: "/docs/components/processing-status" },
      { name: "FlightCoverageAnalyzer", href: "/docs/components/flight-coverage-analyzer" },
      { name: "TourBuilder", href: "/docs/components/tour-builder" },
      { name: "Gallery", href: "/docs/components/gallery" },
    ],
  },
];

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:flex-row sm:gap-10 sm:px-8 sm:py-8">
      <DocsSidebar sections={DOCS_SECTIONS} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
