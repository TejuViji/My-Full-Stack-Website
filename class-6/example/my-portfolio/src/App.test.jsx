// Tests for the main features. Run them with: npm test
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import App from "./App.jsx";
import { profile, projects } from "./data.js";

// Start every test with an empty page.
afterEach(cleanup);

// Checks that the biggest heading is my name.
test("shows my name as the main heading", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(profile.name);
});

// Checks that no menu link points to a missing section.
test("every menu link has a section to jump to", () => {
  const { container } = render(<App />);
  const menuLinks = container.querySelectorAll(".menu a");
  expect(menuLinks.length).toBe(5);
  // For each link, look for the section it jumps to.
  menuLinks.forEach((link) => {
    expect(container.querySelector(link.getAttribute("href"))).not.toBeNull();
  });
});

// Checks that no project is left out.
test("shows one card for each project", () => {
  const { container } = render(<App />);
  expect(container.querySelectorAll("#projects .card")).toHaveLength(projects.length);
});

// Checks that the email link opens the mail app.
test("the email link opens an email", () => {
  render(<App />);
  const email = screen.getByRole("link", { name: "you@example.com" });
  expect(email.getAttribute("href")).toBe("mailto:you@example.com");
});

// Checks that the button downloads the resume file.
test("the resume can be downloaded", () => {
  render(<App />);
  const link = screen.getByRole("link", { name: "Download resume" });
  expect(link.getAttribute("href")).toBe("/resume.pdf");
  expect(link.hasAttribute("download")).toBe(true);
});
