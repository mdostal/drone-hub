import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LazyViewerGate } from "./LazyViewerGate";

describe("<LazyViewerGate>", () => {
  it("defers rendering heavy children until the launch button is clicked and supports unloading", () => {
    const childFactory = vi.fn(() => <div data-testid="heavy-3d-viewer">Mounted 3D Canvas</div>);
    // Mock canvas.getContext so jsdom reports WebGL availability
    const origGetContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({}) as unknown as RenderingContext) as unknown as typeof origGetContext;

    try {
      render(
        <LazyViewerGate
          title="Sample 3D Mesh"
          subtitle="Click to mount Three.js on demand."
          stats={["10.4 MB GLB", "Orbit + Measure"]}
          variant="mesh"
        >
          {childFactory}
        </LazyViewerGate>,
      );

      expect(screen.queryByTestId("heavy-3d-viewer")).toBeNull();
      expect(childFactory).not.toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: /Launch Interactive 3D Viewer/i }));
      expect(screen.getByTestId("heavy-3d-viewer")).toBeInTheDocument();
      expect(childFactory).toHaveBeenCalledTimes(1);

      fireEvent.click(screen.getByRole("button", { name: /Unload 3D/i }));
      expect(screen.queryByTestId("heavy-3d-viewer")).toBeNull();
    } finally {
      HTMLCanvasElement.prototype.getContext = origGetContext;
    }
  });
});
