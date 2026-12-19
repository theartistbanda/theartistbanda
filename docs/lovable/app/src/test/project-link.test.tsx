import { render, screen } from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { ProjectLink } from "@/components/ProjectLink";

// A minimal route tree of its own: RouterProvider renders the matched route, not
// the children passed to it, so the link has to live inside a real route.
async function renderLink(href: string) {
  const root = createRootRoute();
  const home = createRoute({
    getParentRoute: () => root,
    path: "/",
    component: () => (
      <ProjectLink href={href} target="_blank" rel="noreferrer">
        Maestro
      </ProjectLink>
    ),
  });

  const router = createRouter({
    routeTree: root.addChildren([home]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });

  await router.load();

  return render(<RouterProvider router={router} />);
}

describe("ProjectLink", () => {
  it("opens the migrated Maestro page in the same window", async () => {
    await renderLink("/case-maestro");
    const link = screen.getByRole("link", { name: "Maestro" });

    expect(link.getAttribute("href")).toBe("/case-maestro");
    expect(link.getAttribute("target")).toBeNull();
  });

  it("opens an original case-study address locally in the same window", async () => {
    await renderLink("https://dipeshgurav.com/case-evaluateus");
    const link = screen.getByRole("link", { name: "Maestro" });

    expect(link.getAttribute("href")).toBe("/case-evaluateus");
    expect(link.getAttribute("target")).toBeNull();
  });
  it.each(["levelup", "taskgpt-full", "yourhour", "jego", "earlyfoods", "job-desk", "pattern-desk", "job-app-assistant", "repos-pay", "aatmnirbhar"])("opens %s in the same window even when a caller requests a new tab", async (slug) => {
    await renderLink(`/case-${slug}`);
    const link = screen.getByRole("link", { name: "Maestro" });
    expect(link.getAttribute("href")).toBe(`/case-${slug}`);
    expect(link.getAttribute("target")).toBeNull();
  });
});
