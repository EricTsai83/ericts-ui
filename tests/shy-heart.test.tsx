// @vitest-environment jsdom
import { createRef } from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ShyHeart } from "@/registry/base/ui/shy-heart";

vi.mock("@/registry/base/ui/shy-heart.css", () => ({}));

afterEach(cleanup);

describe("ShyHeart", () => {
  it("supports a static decorative rendering", () => {
    const { container } = render(<ShyHeart animated={false} />);
    const root = container.querySelector<HTMLElement>(
      "[data-slot='shy-heart']",
    );

    expect(root?.dataset.animated).toBeUndefined();
    expect(root?.getAttribute("aria-hidden")).toBe("true");
    expect(root?.getAttribute("role")).toBeNull();
  });

  it("forwards its root ref and converts numeric dimensions and durations", () => {
    const ref = createRef<HTMLSpanElement>();

    render(
      <ShyHeart ref={ref} duration={420} size={96} tiltDuration="360ms" />,
    );

    expect(ref.current?.dataset.slot).toBe("shy-heart");
    expect(ref.current?.style.getPropertyValue("--shy-heart-duration")).toBe(
      "420ms",
    );
    expect(ref.current?.style.getPropertyValue("--shy-heart-size")).toBe(
      "96px",
    );
    expect(
      ref.current?.style.getPropertyValue("--shy-heart-tilt-duration"),
    ).toBe("360ms");
  });
});
