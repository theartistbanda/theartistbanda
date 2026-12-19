import { render, screen } from "@testing-library/react";
import { createMemoryHistory, createRootRoute, createRoute, createRouter, RouterProvider } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";

describe("Shared site navigation", () => {
  it("keeps Case Studies on the current page and Let’s talk as an email draft", async () => {
    const root = createRootRoute();
    const page = createRoute({ getParentRoute: () => root, path: "/case-maestro", component: SiteHeader });
    const router = createRouter({ routeTree: root.addChildren([page]), history: createMemoryHistory({ initialEntries: ["/case-maestro"] }) });
    await router.load();
    render(<RouterProvider router={router} />);
    expect(screen.getByRole("link", { name: "Case Studies" }).getAttribute("href")).toBe("#footer-case-studies");
    expect(screen.getByRole("link", { name: "Let’s talk" }).getAttribute("href")).toBe("mailto:contact@dipeshgurav.com");
    expect(screen.getByRole("link", { name: "Dipesh Gurav" }).getAttribute("href")).toBe("/");
    expect(screen.getByRole("link", { name: "About" }).getAttribute("href")).toBe("/about");
  });
});