import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Header } from "@/app/components/sections/Header";

// NOTE: In this repository the components live under `app/components`. Tests are
// grouped here under top-level `components/` per the plan and reference the real
// source via the `@` path alias.

describe("Header theme toggle", () => {
  it("renders a theme toggle in both the desktop and mobile layouts", () => {
    render(<Header />);

    // The component renders both the desktop (lg) and mobile layouts; each
    // contains its own theme switcher button sharing the same state.
    const toggles = screen.getAllByLabelText("Switch to dark mode");
    expect(toggles).toHaveLength(2);
  });

  it("adds the `dark` class to the document root when toggled on from the desktop layout", async () => {
    const user = userEvent.setup();
    render(<Header />);

    expect(document.documentElement.classList.contains("dark")).toBe(false);

    const [desktopToggle] = screen.getAllByLabelText("Switch to dark mode");
    await user.click(desktopToggle);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    // Both layouts reflect the new shared state.
    expect(screen.getAllByLabelText("Switch to light mode")).toHaveLength(2);
  });

  it("removes the `dark` class when toggled back off", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const [desktopToggle] = screen.getAllByLabelText("Switch to dark mode");
    await user.click(desktopToggle);
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    const [desktopToggleOn] = screen.getAllByLabelText("Switch to light mode");
    await user.click(desktopToggleOn);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("shares theme state when toggled from the mobile layout", async () => {
    const user = userEvent.setup();
    render(<Header />);

    // Second toggle belongs to the mobile flat layout.
    const mobileToggle = screen.getAllByLabelText("Switch to dark mode")[1];
    await user.click(mobileToggle);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(screen.getAllByLabelText("Switch to light mode")).toHaveLength(2);
  });
});
