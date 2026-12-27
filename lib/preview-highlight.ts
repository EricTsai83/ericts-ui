import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { highlightHast } from "fumadocs-core/highlight";
import { toHtml } from "hast-util-to-html";

import type { ComponentCodeFile, PreviewHighlight } from "@/lib/code-model";

export const highlightDirectory = path.join(process.cwd(), "public", "_code");

/** Shared dependencies and identical files across variants use one asset. */
export function highlightFilename({ language, source }: ComponentCodeFile) {
  return (
    createHash("sha256")
      .update(language)
      .update("\0")
      .update(source)
      .digest("hex") + ".txt"
  );
}

export async function highlightLines({ source, language }: ComponentCodeFile) {
  const tree = await highlightHast(source.trimEnd(), { lang: language });
  const pre = tree.children[0];
  const code = pre?.type === "element" && pre.children[0];
  if (!code || code.type !== "element" || code.tagName !== "code") {
    throw new Error("Expected highlighted code inside a pre element.");
  }
  // Only escaped Shiki output belongs in a highlight asset.
  return toHtml(code.children);
}

/** A collapsed 8rem panel shows at most eight lines. */
export const previewLineCount = 8;

export function describeHighlight(
  filename: string,
  html: string,
): PreviewHighlight {
  const digest = createHash("sha256").update(html).digest();
  return {
    // A theme or tokenizer change can update the markup without editing the source.
    url: `/_code/${filename}?v=${digest.toString("hex").slice(0, 12)}`,
    integrity: `sha256-${digest.toString("base64")}`,
    preview: html.split("\n", previewLineCount).join("\n"),
  };
}

export async function getPreviewHighlight(file: ComponentCodeFile) {
  const filename = highlightFilename(file);
  let html: string;
  try {
    html = await readFile(path.join(highlightDirectory, filename), "utf8");
  } catch (error) {
    // next dev can run before asset generation or after editing a source file.
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return;
    throw error;
  }
  return describeHighlight(filename, html);
}
