/**
 * CSS as a registry item's `css` field holds it: selectors or at-rules
 * (`@utility bevel`) mapping to declarations or nested rules (`&::before`).
 */
export type CssRule = { [property: string]: string | CssRule };

export type CssRules = Record<string, CssRule>;

function serializeRule(
  selector: string,
  rule: CssRule,
  indent: string,
): string {
  const body = Object.entries(rule).map(([key, value]) =>
    typeof value === "string"
      ? `${indent}  ${key}: ${value};`
      : serializeRule(key, value, `${indent}  `),
  );

  return `${indent}${selector} {\n${body.join("\n")}\n${indent}}`;
}

/** The rules as stylesheet text, in the order `shadcn add` would write them. */
export function serializeCssRules(rules: CssRules) {
  return Object.entries(rules)
    .map(([selector, rule]) => serializeRule(selector, rule, ""))
    .join("\n\n");
}
