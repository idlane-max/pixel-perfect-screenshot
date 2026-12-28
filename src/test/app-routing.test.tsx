import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["rh", "technique"])("allows direct access to the %s journey without the landing", (journey) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/${journey}`);
    expect(matches.at(-1)?.routeId).toBe(`/${journey}/`);
    expect(matches.some((match) => match.routeId === "/")).toBe(false);
  });

  it.each([
    "/rh/cv", "/rh/portfolio", "/rh/veille", "/rh/contact",
    "/technique/cv", "/technique/portfolio", "/technique/veille", "/technique/contact",
  ])("matches the requested content page %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
  });
});
