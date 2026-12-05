import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";
import { portfolioData } from "./data/portfolioData";

// This test confirms that the centralized portfolio data has a valid resume path.
describe("portfolio data", () => {
  it("uses the public resume path", () => {
    expect(portfolioData.resumeFile).toBe("/resume.pdf");
  });

  it("does not contain private phone or address fields", () => {
    const publicText = JSON.stringify(portfolioData);
    expect(publicText).not.toMatch(/phone/i);
    expect(publicText).not.toMatch(/address/i);
  });
});

// This test confirms that the hero and resume download render.
describe("hero", () => {
  it("shows the name and a resume download", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolioData.name);
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute(
      "href",
      "/resume.pdf",
    );
  });
});

// This test confirms that the mobile navigation can open and close.
describe("mobile navigation", () => {
  it("toggles the menu state", async () => {
    const user = userEvent.setup();
    render(<App />);
    const menuButton = screen.getByRole("button", { name: "Open menu" });
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});
