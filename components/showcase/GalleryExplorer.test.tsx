import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { COMPONENT_CATALOG } from "@/lib/component-catalog";
import { GalleryExplorer } from "./GalleryExplorer";

describe("<GalleryExplorer>", () => {
  it("filters by category and search query, supports compact list view, and resets empty states", () => {
    render(<GalleryExplorer entries={COMPONENT_CATALOG} />);

    expect(screen.getByText("LayerViewer")).toBeInTheDocument();
    expect(screen.getByText("VideoTour")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Pipeline & Ops/i }));
    expect(screen.getByText("FlightCoverageAnalyzer")).toBeInTheDocument();
    expect(screen.queryByText("Model3D")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /^List$/i }));
    expect(screen.getByText("FlightCoverageAnalyzer")).toBeInTheDocument();

    const search = screen.getByRole("searchbox", { name: /Filter components/i });
    fireEvent.change(search, { target: { value: "nonexistent-xyz" } });
    expect(screen.getByText(/No components match/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Reset filters/i }));
    expect(screen.getByText("Model3D")).toBeInTheDocument();
  });
});
