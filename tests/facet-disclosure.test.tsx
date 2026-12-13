// @vitest-environment jsdom
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { FacetDisclosure } from "@/components/facet-disclosure";

afterEach(cleanup);

function renderDisclosure() {
  const view = render(
    <FacetDisclosure label="install by hand instead">
      <p>the steps</p>
    </FacetDisclosure>,
  );
  const details = view.container.querySelector("details");
  const summary = screen.getByText("install by hand instead");

  if (!details) throw new Error("No details element rendered.");

  return { details, summary };
}

describe("FacetDisclosure", () => {
  it("mounts what it opens on the first open, in the same render", () => {
    const { details, summary } = renderDisclosure();

    expect(details.open).toBe(false);
    expect(screen.queryByText("the steps")).toBeNull();

    fireEvent.click(summary);

    expect(details.open).toBe(true);
    expect(screen.getByText("the steps")).toBeTruthy();
  });

  it("keeps the content mounted once it closes again", () => {
    const { details, summary } = renderDisclosure();

    fireEvent.click(summary);
    fireEvent.click(summary);

    expect(details.open).toBe(false);
    expect(screen.getByText("the steps")).toBeTruthy();
  });

  it("follows an open the browser makes itself", () => {
    const { details } = renderDisclosure();

    details.open = true;
    fireEvent(details, new Event("toggle"));

    expect(screen.getByText("the steps")).toBeTruthy();
  });

  it("mounts the content when a click before hydration opened it", async () => {
    const element = (
      <FacetDisclosure label="install by hand instead">
        <p>the steps</p>
      </FacetDisclosure>
    );
    const container = document.createElement("div");
    container.innerHTML = renderToString(element);
    document.body.append(container);
    const details = container.querySelector("details");
    if (!details) throw new Error("No details element rendered.");

    // The browser opens the details on its own before React is there.
    details.open = true;
    await act(async () => {
      render(element, { container, hydrate: true });
    });

    expect(details.open).toBe(true);
    expect(screen.getByText("the steps")).toBeTruthy();

    // The next click closes it, as it would any open disclosure.
    fireEvent.click(screen.getByText("install by hand instead"));
    expect(details.open).toBe(false);
  });
});
