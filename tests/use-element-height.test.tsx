// @vitest-environment jsdom
import { useLayoutEffect } from "react";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useElementHeight } from "@/registry/base/hooks/use-element-height";

class ResizeObserverMock implements ResizeObserver {
  static instances: ResizeObserverMock[] = [];

  readonly callback: ResizeObserverCallback;
  readonly observe = vi.fn<(target: Element) => void>();
  readonly unobserve = vi.fn<(target: Element) => void>();
  readonly disconnect = vi.fn<() => void>();

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    ResizeObserverMock.instances.push(this);
  }

  takeRecords() {
    return [];
  }
}

const originalResizeObserver = globalThis.ResizeObserver;
let layoutHeight = 40;

beforeEach(() => {
  ResizeObserverMock.instances = [];
  globalThis.ResizeObserver = ResizeObserverMock;
  layoutHeight = 40;
  vi.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockImplementation(
    () => layoutHeight,
  );
});

afterEach(() => {
  cleanup();
  globalThis.ResizeObserver = originalResizeObserver;
  vi.restoreAllMocks();
});

function HeightHarness({
  threshold,
  version = 0,
  measureVersion = 0,
}: {
  threshold?: number;
  version?: number;
  measureVersion?: number;
}) {
  const [ref, height, measure] = useElementHeight<HTMLDivElement>(threshold);

  useLayoutEffect(() => {
    if (measureVersion > 0) measure();
  }, [measure, measureVersion]);

  return (
    <>
      <div key={version} ref={ref} data-testid="measured" />
      <output data-testid="height">{height ?? "null"}</output>
    </>
  );
}

/** Lays the element out at `height`, then delivers the observer's signal. */
function resizeTo(observer: ResizeObserverMock, height: number) {
  layoutHeight = height;
  observer.callback([], observer);
}

describe("useElementHeight", () => {
  it("measures immediately and tracks border-box height changes", () => {
    render(<HeightHarness />);

    expect(screen.getByTestId("height").textContent).toBe("40");
    expect(ResizeObserverMock.instances).toHaveLength(1);

    const observer = ResizeObserverMock.instances[0];
    const measured = screen.getByTestId("measured");

    expect(observer.observe).toHaveBeenCalledWith(measured);

    act(() => {
      resizeTo(observer, 84);
    });

    expect(screen.getByTestId("height").textContent).toBe("84");
  });

  it("ignores sub-pixel changes within the default threshold", () => {
    render(<HeightHarness />);

    const observer = ResizeObserverMock.instances[0];

    act(() => {
      resizeTo(observer, 80);
      resizeTo(observer, 80.4);
    });

    expect(screen.getByTestId("height").textContent).toBe("80");
  });

  it("uses a custom threshold to suppress measurement noise", () => {
    render(<HeightHarness threshold={2} />);

    const observer = ResizeObserverMock.instances[0];

    act(() => {
      resizeTo(observer, 80);
      resizeTo(observer, 81);
    });

    expect(screen.getByTestId("height").textContent).toBe("80");

    act(() => {
      resizeTo(observer, 83);
    });

    expect(screen.getByTestId("height").textContent).toBe("83");
  });

  it("can remeasure synchronously after a layout-changing render", () => {
    const view = render(<HeightHarness />);

    layoutHeight = 84;
    view.rerender(<HeightHarness measureVersion={1} />);

    expect(screen.getByTestId("height").textContent).toBe("84");
  });

  it("reads the layout height, not a transformed element's painted box", () => {
    render(<HeightHarness />);

    const observer = ResizeObserverMock.instances[0];
    const measured = screen.getByTestId("measured");

    // Mid scale-in, the painted box is half the layout box.
    vi.spyOn(measured, "getBoundingClientRect").mockReturnValue({
      x: 0,
      y: 0,
      top: 0,
      right: 50,
      bottom: 48,
      left: 0,
      width: 50,
      height: 48,
      toJSON: () => ({}),
    });

    act(() => {
      resizeTo(observer, 96);
    });

    expect(screen.getByTestId("height").textContent).toBe("96");
  });

  it("disconnects observers when the measured element changes or unmounts", () => {
    const view = render(<HeightHarness />);
    const firstObserver = ResizeObserverMock.instances[0];

    view.rerender(<HeightHarness version={1} />);

    expect(firstObserver.disconnect).toHaveBeenCalled();
    expect(ResizeObserverMock.instances).toHaveLength(2);

    const secondObserver = ResizeObserverMock.instances[1];

    view.unmount();

    expect(secondObserver.disconnect).toHaveBeenCalled();
  });

  it("keeps the initial measurement when ResizeObserver is unavailable", () => {
    globalThis.ResizeObserver = undefined as unknown as typeof ResizeObserver;

    render(<HeightHarness />);

    expect(screen.getByTestId("height").textContent).toBe("40");
    expect(ResizeObserverMock.instances).toHaveLength(0);
  });

  it("keeps the observer's unrounded border box rather than offsetHeight", () => {
    render(<HeightHarness threshold={0} />);
    const [observer] = ResizeObserverMock.instances;

    act(() => {
      observer.callback(
        [
          {
            borderBoxSize: [{ blockSize: 100.4, inlineSize: 0 }],
          } as unknown as ResizeObserverEntry,
        ],
        observer,
      );
    });

    expect(screen.getByTestId("height").textContent).toBe("100.4");
  });
});
