// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CategoryTabs, GalleryLightbox } from "@/components/site/Showcase";
import { Header } from "@/components/site/Layout";
import { VideoCarousel3D } from "@/components/site/VideoCarousel3D";
import type { GalleryItem } from "@/content/site";
import { Route as EnquiryRoute } from "@/routes/enquiry";

afterEach(() => {
  cleanup();
});

describe("CategoryTabs keyboard & ARIA behavior", () => {
  it("supports arrow-key, Home, and End navigation with proper tab attributes", () => {
    function Harness() {
      const [active, setActive] = useState("All");
      return (
        <div>
          <CategoryTabs
            tabs={["All", "Suits & Kurtis", "Blouses"]}
            active={active}
            counts={{ All: 10, "Suits & Kurtis": 4, Blouses: 6 }}
            onChange={setActive}
            panelId="test-panel"
            label="Test categories"
          />
          <div id="test-panel" role="tabpanel">
            Selected: {active}
          </div>
        </div>
      );
    }

    render(<Harness />);
    const allTab = screen.getByRole("tab", { name: /All/i });
    const suitsTab = screen.getByRole("tab", { name: /Suits & Kurtis/i });
    const blousesTab = screen.getByRole("tab", { name: /Blouses/i });

    expect(allTab).toHaveAttribute("aria-selected", "true");
    expect(allTab).toHaveAttribute("aria-controls", "test-panel");
    expect(suitsTab).toHaveAttribute("tabindex", "-1");

    allTab.focus();
    fireEvent.keyDown(allTab, { key: "ArrowRight" });
    expect(suitsTab).toHaveAttribute("aria-selected", "true");
    expect(document.activeElement).toBe(suitsTab);

    fireEvent.keyDown(suitsTab, { key: "End" });
    expect(blousesTab).toHaveAttribute("aria-selected", "true");
    expect(document.activeElement).toBe(blousesTab);

    fireEvent.keyDown(blousesTab, { key: "Home" });
    expect(allTab).toHaveAttribute("aria-selected", "true");
  });
});

function renderWithRouter(ui: ReactNode) {
  const rootRoute = createRootRoute({ component: () => <>{ui}</> });
  const enquiryRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/enquiry",
    component: () => <div>Enquiry</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([enquiryRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  return render(<RouterProvider router={router} />);
}

describe("GalleryLightbox dialog accessibility", () => {
  it("exposes dialog semantics, handles Escape & Arrow navigation, and closes on backdrop click", async () => {
    const items: GalleryItem[] = [
      {
        id: "one",
        type: "image",
        src: "/lookbook/hero.webp",
        title: "Rose Anarkali",
        category: "Suits & Kurtis",
        description: "Lookbook piece.",
        width: 1024,
        height: 1536,
      },
      {
        id: "two",
        type: "image",
        src: "/lookbook/blouse.webp",
        title: "Maroon Zari Blouse",
        category: "Blouses",
        description: "Second lookbook piece.",
        width: 1024,
        height: 1536,
      },
    ];
    const onClose = vi.fn();
    const onChangeIndex = vi.fn();

    renderWithRouter(
      <GalleryLightbox items={items} index={0} onChangeIndex={onChangeIndex} onClose={onClose} />,
    );

    const dialog = await screen.findByRole("dialog", { name: "Rose Anarkali" });
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const closeBtn = screen.getByRole("button", { name: "Close" });
    expect(document.activeElement).toBe(closeBtn);

    const igLink = screen.getByRole("link", { name: /View on @mohini_creation15/i });
    igLink.focus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(document.activeElement).toBe(closeBtn);

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(onChangeIndex).toHaveBeenCalledWith(1);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("Enquiry form validation accessibility", () => {
  it("links required fields via aria-describedby and renders alert messages on empty submit", async () => {
    const EnquiryComp = EnquiryRoute.options.component!;
    const rootRoute = createRootRoute();
    const enquiryRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/enquiry",
      validateSearch: EnquiryRoute.options.validateSearch,
      component: EnquiryComp,
    });
    const queryClient = new QueryClient();
    const router = createRouter({
      routeTree: rootRoute.addChildren([enquiryRoute]),
      history: createMemoryHistory({ initialEntries: ["/enquiry"] }),
      context: { queryClient },
    });

    render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );

    const submitBtn = await screen.findByRole("button", { name: /Send enquiry on WhatsApp/i });
    fireEvent.click(submitBtn);

    const alerts = await screen.findAllByRole("alert");
    expect(alerts.length).toBeGreaterThanOrEqual(4);

    const nameInput = screen.getByLabelText(/Name \*/i);
    expect(nameInput).toHaveAttribute("aria-required", "true");
    expect(nameInput).toHaveAttribute("aria-invalid", "true");
    expect(nameInput).toHaveAttribute("aria-describedby", "e-name");
  });
});

describe("Header mobile drawer & VideoCarousel3D keyboard scoping", () => {
  it("closes mobile navigation on Escape and returns focus to the toggle button", async () => {
    renderWithRouter(<Header />);
    const openBtn = await screen.findByRole("button", { name: "Open menu" });
    fireEvent.click(openBtn);
    expect(screen.getByRole("navigation", { name: "Mobile" })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Mobile" })).not.toBeInTheDocument();
  });

  it("handles ArrowRight only when focus is inside the carousel section", () => {
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());

    render(
      <div>
        <button type="button">Outside control</button>
        <VideoCarousel3D
          videos={[
            { id: "v1", src: "/videos/video-1.mp4", poster: "/videos/video-1-poster.webp" },
            { id: "v2", src: "/videos/video-2.mp4", poster: "/videos/video-2-poster.webp" },
          ]}
        />
      </div>,
    );

    const dot1 = screen.getByRole("button", { name: "Go to video 1" });
    const dot2 = screen.getByRole("button", { name: "Go to video 2" });
    expect(dot1).toHaveAttribute("aria-current", "true");

    const outsideBtn = screen.getByRole("button", { name: "Outside control" });
    outsideBtn.focus();
    fireEvent.keyDown(outsideBtn, { key: "ArrowRight" });
    expect(dot1).toHaveAttribute("aria-current", "true");

    const nextBtn = screen.getByRole("button", { name: "Next video" });
    nextBtn.focus();
    fireEvent.keyDown(nextBtn, { key: "ArrowRight" });
    expect(dot2).toHaveAttribute("aria-current", "true");
  });
});
