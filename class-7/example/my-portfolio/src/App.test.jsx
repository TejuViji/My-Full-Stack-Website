import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeContext";
import { portfolioData } from "./data/portfolioData";

// The same projects as public/data/projects.json, short version.
const sampleProjects = [
  { id: 1, name: "Linktree clone page", description: "Links page.", technologies: ["HTML", "CSS"] },
  { id: 2, name: "To-do API", description: "Tasks API.", technologies: ["Python", "FastAPI"] },
];

// This function draws the whole app the same way main.jsx does.
function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  );
}

// Before every test: a fake fetch that returns our sample projects, and an empty localStorage.
beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => sampleProjects })),
  );
  localStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("portfolio data", () => {
  it("uses the public resume path and no private fields", () => {
    expect(portfolioData.resumeFile).toBe("/resume.pdf");
    const publicText = JSON.stringify(portfolioData);
    expect(publicText).not.toMatch(/phone/i);
    expect(publicText).not.toMatch(/address/i);
  });
});

describe("props and lists", () => {
  it("shows the name, the resume download and every skill", () => {
    renderApp();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(portfolioData.name);
    expect(screen.getByRole("link", { name: /download resume/i })).toHaveAttribute(
      "href",
      "/resume.pdf",
    );
    for (const skill of portfolioData.skills) {
      expect(within(document.getElementById("skills")).getByText(skill)).toBeInTheDocument();
    }
  });
});

describe("state and events", () => {
  it("opens and closes the mobile menu, also with Escape", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await user.keyboard("{Escape}");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });
});

describe("context and useEffect", () => {
  it("switches to dark and saves it", async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole("button", { name: /switch to dark theme/i }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
  });
});

describe("fetching and filtering projects", () => {
  it("loads the projects, then filters them", async () => {
    const user = userEvent.setup();
    renderApp();
    expect(await screen.findByText("To-do API")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "FastAPI" }));
    expect(screen.queryByText("Linktree clone page")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 2")).toBeInTheDocument();
  });

  it("shows an error when loading fails", async () => {
    fetch.mockResolvedValueOnce({ ok: false, status: 500 });
    renderApp();
    expect(await screen.findByRole("alert")).toHaveTextContent(/could not be loaded/i);
  });
});

describe("controlled form", () => {
  it("keeps Send disabled until the form is filled in", async () => {
    const user = userEvent.setup();
    renderApp();
    const send = screen.getByRole("button", { name: "Send message" });
    expect(send).toBeDisabled();
    await user.type(screen.getByLabelText("Your name"), "Sam");
    await user.type(screen.getByLabelText("Message"), "Hi");
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
    await user.type(screen.getByLabelText("Message"), " there, nice site!");
    expect(send).toBeEnabled();
  });
});
