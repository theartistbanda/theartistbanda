import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { experience } from "@/lib/portfolio";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each(experience.flatMap((group) => group.cards))("matches the local page for $name", (card) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(card.href.startsWith("/case-")).toBe(true);
    expect(router.matchRoutes(card.href).at(-1)?.routeId).toBe(card.href);
  });
  it("opens About as its own page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
  });
  it("opens the migrated Maestro page from the portfolio destination", () => {
    const maestro = experience.flatMap((group) => group.cards).find((card) => card.name === "Maestro");
    expect(maestro?.href).toBe("/case-maestro");
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(maestro!.href).at(-1)?.routeId).toBe("/case-maestro");
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
