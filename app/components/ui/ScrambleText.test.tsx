import { describe, it, expect, afterEach, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { ScrambleText } from "./ScrambleText";

// NOTE: The issue references a `Mascot` event-bus component, but this
// repository has no Mascot / `triggerMascotAction`. `ScrambleText` is the
// equivalent interactive/stateful component here (timer-driven scramble
// effect used across the Header and Footer), so it gets the focused coverage.

describe("ScrambleText", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the provided text verbatim when not triggered", () => {
    render(<ScrambleText text="Experience" />);
    expect(screen.getByText("Experience")).toBeInTheDocument();
  });

  it("resolves back to the original text after the scramble animation completes", () => {
    vi.useFakeTimers();
    render(<ScrambleText text="Skills" trigger />);

    // Drive the scramble interval to completion. Each character locks in after
    // a few frames (20ms per frame), so advancing well past text.length * 3
    // frames guarantees the effect has fully resolved.
    act(() => {
      vi.advanceTimersByTime(20 * ("Skills".length * 3 + 5));
    });

    expect(screen.getByText("Skills")).toBeInTheDocument();
  });

  it("restores the original text when the trigger is turned off", () => {
    const { rerender } = render(<ScrambleText text="Contact" trigger />);
    rerender(<ScrambleText text="Contact" trigger={false} />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });
});
