// The theme toggle goes through the dostal-tools motion kit's wipe: the new theme is in place when the
// transition snapshots it, a keyboard activation starts at the button, and reduced motion (the OS setting or
// <html data-motion="reduce">) just changes the theme.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeToggle } from "./ThemeToggle";

const doc = document as unknown as { startViewTransition?: unknown };

function mockMatchMedia(reduce: boolean) {
  window.matchMedia = ((query: string) => ({
    matches: query.includes("prefers-reduced-motion") ? reduce : false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

function mockViewTransition(seen?: string[]) {
  const start = vi.fn((cb: () => void) => {
    cb();
    seen?.push(document.documentElement.getAttribute("data-theme") ?? "none");
    return { ready: Promise.resolve(), finished: Promise.resolve() };
  });
  doc.startViewTransition = start;
  return start;
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  delete document.documentElement.dataset.motion;
  document.documentElement.animate = vi.fn() as unknown as typeof document.documentElement.animate;
  mockMatchMedia(false);
});

afterEach(() => {
  delete doc.startViewTransition;
  vi.restoreAllMocks();
});

describe("ThemeToggle", () => {
  it("switches theme inside a view transition, with the new theme in place when it snapshots", async () => {
    const seen: string[] = [];
    const start = mockViewTransition(seen);
    render(<ThemeToggle />);
    const btn = await screen.findByRole("button", { name: /Switch to light theme/ });
    fireEvent.click(btn);
    expect(start).toHaveBeenCalledOnce();
    expect(seen).toEqual(["light"]);
    expect(window.localStorage.getItem("dh-theme")).toBe("light");
    fireEvent.click(await screen.findByRole("button", { name: /Switch to dark theme/ }));
    expect(seen).toEqual(["light", "dark"]);
  });

  it("starts the wipe at the button centre for a keyboard activation (a click at 0,0)", async () => {
    mockViewTransition();
    render(<ThemeToggle />);
    const btn = await screen.findByRole("button", { name: /Switch to light theme/ });
    vi.spyOn(btn, "getBoundingClientRect").mockReturnValue({ left: 200, top: 10, width: 60, height: 40, right: 260, bottom: 50, x: 200, y: 10, toJSON: () => ({}) });
    fireEvent.click(btn, { clientX: 0, clientY: 0, detail: 0 });
    await Promise.resolve();
    await Promise.resolve();
    const animate = document.documentElement.animate as unknown as ReturnType<typeof vi.fn>;
    expect((animate.mock.calls[0][0] as { clipPath: string[] }).clipPath[0]).toBe("circle(0px at 230px 30px)");
  });

  it("changes the theme at once under prefers-reduced-motion", async () => {
    mockMatchMedia(true);
    const start = mockViewTransition();
    render(<ThemeToggle />);
    fireEvent.click(await screen.findByRole("button", { name: /Switch to light theme/ }));
    expect(start).not.toHaveBeenCalled();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });

  it('changes the theme at once under <html data-motion="reduce"> even when the OS allows motion', async () => {
    document.documentElement.dataset.motion = "reduce";
    const start = mockViewTransition();
    render(<ThemeToggle />);
    fireEvent.click(await screen.findByRole("button", { name: /Switch to light theme/ }));
    expect(start).not.toHaveBeenCalled();
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
  });
});
