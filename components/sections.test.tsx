import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render } from "@testing-library/react";
import { Hero } from "@/app/components/sections/Hero";
import { Experience } from "@/app/components/sections/Experience";
import { Skills } from "@/app/components/sections/Skills";
import { Certifications } from "@/app/components/sections/Certifications";
import { Education } from "@/app/components/sections/Education";
import { Footer } from "@/app/components/sections/Footer";

// Smoke tests: each section should mount without throwing and render an
// identifiable piece of content sourced from `resumeData`.

describe("section smoke renders", () => {
  beforeEach(() => {
    // Hero -> TerminalDemo drives long-running animation timers; fake timers
    // keep them from firing asynchronously during the render assertions.
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders Hero", () => {
    const { container } = render(<Hero />);
    expect(container).toHaveTextContent("SENIOR BACKEND");
  });

  it("renders Experience", () => {
    const { container } = render(<Experience />);
    expect(container).toHaveTextContent("PROFESSIONAL EXPERIENCE");
  });

  it("renders Skills", () => {
    const { container } = render(<Skills />);
    expect(container).toHaveTextContent("TECHNICAL ARSENAL");
  });

  it("renders Certifications", () => {
    const { container } = render(<Certifications />);
    expect(container).toHaveTextContent("LICENSES & CERTIFICATIONS");
  });

  it("renders Education", () => {
    const { container } = render(<Education />);
    expect(container).toHaveTextContent("ACADEMICS & INTERESTS");
  });

  it("renders Footer", () => {
    const { container } = render(<Footer />);
    expect(container).toHaveTextContent("GANESHDIP DUMBARE");
  });
});
