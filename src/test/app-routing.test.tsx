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

  it("matches the Nudge case study at /nudge", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/nudge");

    expect(matches.at(-1)?.routeId).toBe("/nudge");
  });
  it("matches the Finorix case study at /finorix", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/finorix").at(-1)?.routeId).toBe("/finorix");
  });
  it("matches the AnesthesiaGuard case study at /anesthesia", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/anesthesia").at(-1)?.routeId).toBe("/anesthesia");
  });
  it("matches the MLOps case study at /mlops", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/mlops").at(-1)?.routeId).toBe("/mlops");
  });
  it("matches the EmbedAI case study at /embedai", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/embedai").at(-1)?.routeId).toBe("/embedai");
  });
});
