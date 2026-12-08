import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/site/Reveal";
import { isSplashGone, useSplashDone } from "@/hooks/use-splash-done";

function SplashHookProbe() {
  const done = useSplashDone();
  return <span data-testid="splash-done">{done ? "ready" : "waiting"}</span>;
}

describe("Inline splash coordination (useSplashDone & Reveal gating)", () => {
  beforeEach(() => {
    delete (window as Window & { __mcSplashDone?: boolean }).__mcSplashDone;
    document.documentElement.classList.remove("mc-skip");
  });

  afterEach(() => {
    document.getElementById("splash")?.remove();
    delete (window as Window & { __mcSplashDone?: boolean }).__mcSplashDone;
    document.documentElement.classList.remove("mc-skip");
    vi.unstubAllGlobals();
  });

  it("reports true immediately when #splash element is absent", () => {
    expect(isSplashGone()).toBe(true);
    render(<SplashHookProbe />);
    expect(screen.getByTestId("splash-done")).toHaveTextContent("ready");
  });

  it("waits while #splash is active and unlocks on splash-done event", () => {
    const splash = document.createElement("div");
    splash.id = "splash";
    document.body.appendChild(splash);

    const observeMock = vi.fn();
    class MockIO implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "0px 0px -60px 0px";
      readonly thresholds = [0.15];
      observe = observeMock;
      unobserve = vi.fn();
      disconnect = vi.fn();
      takeRecords = () => [];
    }
    vi.stubGlobal("IntersectionObserver", MockIO);

    render(
      <>
        <SplashHookProbe />
        <Reveal>
          <span>Below fold card</span>
        </Reveal>
      </>,
    );

    expect(screen.getByTestId("splash-done")).toHaveTextContent("waiting");
    expect(observeMock).not.toHaveBeenCalled();

    act(() => {
      (window as Window & { __mcSplashDone?: boolean }).__mcSplashDone = true;
      window.dispatchEvent(new Event("splash-done"));
    });

    expect(screen.getByTestId("splash-done")).toHaveTextContent("ready");
    expect(observeMock).toHaveBeenCalledTimes(1);
  });
});
