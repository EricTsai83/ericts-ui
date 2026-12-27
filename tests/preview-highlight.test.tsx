// @vitest-environment jsdom
import { readFile } from "node:fs/promises";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import type { ComponentCodeFile } from "@/lib/code-model";
import {
  describeHighlight,
  getPreviewHighlight,
  highlightFilename,
  highlightLines,
  previewLineCount,
} from "@/lib/preview-highlight";
import { BaseComponentPreview } from "@/components/showcase/base-preview";

vi.mock("node:fs/promises", { spy: true });

vi.mock("@/components/registry-preview", () => ({
  PreviewCornerSlotProvider: ({ children }: { children: React.ReactNode }) =>
    children,
  RegistryPreview: () => null,
}));

const file: ComponentCodeFile = {
  name: "example.tsx",
  language: "tsx",
  source: [
    'const html = "<script>alert(1)</script>";',
    ...Array.from({ length: previewLineCount }, (_, i) => `// Line ${i + 2}`),
    "export default html;",
  ].join("\n"),
};

async function renderPreview() {
  const html = await highlightLines(file);
  const previewHighlight = describeHighlight(highlightFilename(file), html);
  const view = render(
    <BaseComponentPreview
      name="example"
      codeVariants={[
        {
          value: "motion",
          label: "Motion",
          files: [{ ...file, previewHighlight }],
        },
      ]}
    />,
  );
  return { ...view, html, previewHighlight };
}

describe("highlight asset lookup", () => {
  it("falls back to inline highlighting only for missing files", async () => {
    const denied = Object.assign(new Error("Permission denied"), {
      code: "EACCES",
    });
    vi.mocked(readFile)
      .mockRejectedValueOnce(
        Object.assign(new Error("Missing"), { code: "ENOENT" }),
      )
      .mockRejectedValueOnce(denied);
    await expect(getPreviewHighlight(file)).resolves.toBeUndefined();
    await expect(getPreviewHighlight(file)).rejects.toBe(denied);
  });
});

describe("folded source code", () => {
  it("loads only the visible lines initially and copies the full file while highlighting loads", async () => {
    const request = Promise.withResolvers<Response>();
    const fetchAsset = vi.fn(() => request.promise);
    vi.stubGlobal("fetch", fetchAsset);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    const { container, html, previewHighlight } = await renderPreview();
    expect(container.querySelectorAll("code .line")).toHaveLength(
      previewLineCount,
    );
    expect(container.textContent).not.toContain("export default");
    expect(fetchAsset).not.toHaveBeenCalled();
    const lastLine = () =>
      Array.from(container.querySelectorAll("code .line")).at(-1);
    const firstLine = container.querySelector("code .line")?.innerHTML;
    expect(firstLine).toContain("--shiki-light");

    fireEvent.click(screen.getByRole("button", { name: "View Code" }));
    expect(fetchAsset).toHaveBeenCalledWith(
      previewHighlight.url,
      expect.objectContaining({
        integrity: previewHighlight.integrity,
      }),
    );
    expect(container.querySelector("code")?.textContent).toBe(file.source);
    expect(container.querySelector("code .line")?.innerHTML).toBe(firstLine);
    expect(lastLine()?.querySelector("span[style]")).toBeNull();
    await act(async () => {
      fireEvent.click(
        screen.getByRole("button", { name: "Copy example.tsx source code" }),
      );
    });
    expect(writeText).toHaveBeenCalledWith(file.source);

    await act(async () => request.resolve(new Response(html)));
    expect(lastLine()?.querySelector("span[style]")).toBeTruthy();
    expect(container.querySelector("code")?.textContent).toBe(file.source);
    expect(container.querySelector("script")).toBeNull();
  });

  it("keeps readable source if the highlight was retired and aborts on unmount", async () => {
    const fetchAsset = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("missing", { status: 404 }));
    vi.stubGlobal("fetch", fetchAsset);
    const { container, unmount } = await renderPreview();
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "View Code" }));
    });
    expect(container.querySelector("code")?.textContent).toBe(file.source);
    unmount();
    expect(fetchAsset.mock.calls[0][1]?.signal?.aborted).toBe(true);
  });
});
