import { afterEach } from "vitest";

// Testing Library only auto-cleans when Vitest globals are on; they are not
// here, so unmount every render after each test in DOM environments.
afterEach(async () => {
  if (typeof document === "undefined") return;
  const { cleanup } = await import("@testing-library/react");
  cleanup();
});
