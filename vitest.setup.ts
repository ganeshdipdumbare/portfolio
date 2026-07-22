import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Ensure a clean DOM/state between tests.
afterEach(() => {
  cleanup();
  // The theme toggle mutates the document root; reset it so tests stay isolated.
  document.documentElement.classList.remove("dark");
});

// jsdom does not implement matchMedia; several components/libraries rely on it.
if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

// jsdom lacks ResizeObserver, used by some animation libraries.
if (!("ResizeObserver" in window)) {
  class ResizeObserverMock {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  // @ts-expect-error assigning mock onto the global
  window.ResizeObserver = ResizeObserverMock;
}

// jsdom does not implement IntersectionObserver.
if (!("IntersectionObserver" in window)) {
  class IntersectionObserverMock {
    root = null;
    rootMargin = "";
    thresholds = [];
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  // @ts-expect-error assigning mock onto the global
  window.IntersectionObserver = IntersectionObserverMock;
}

// jsdom does not implement scrollTo.
if (!window.scrollTo) {
  // @ts-expect-error assigning mock onto the global
  window.scrollTo = vi.fn();
}

// Provide a clipboard mock so copy interactions do not throw.
if (!navigator.clipboard) {
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
  });
}
