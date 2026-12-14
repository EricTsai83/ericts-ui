// @vitest-environment jsdom
import { act } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { StatusButton } from "@/registry/base/ui/status-button";

function createDeferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((res) => {
    resolve = res;
  });
  return { promise, resolve };
}

describe("StatusButton", () => {
  it("does not schedule timers or update state after unmount mid-click", async () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const deferred = createDeferred<void>();
    const onClick = vi.fn(() => deferred.promise);

    const { unmount } = render(<StatusButton onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));

    const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout");

    unmount();

    deferred.resolve();
    await Promise.resolve();
    await Promise.resolve();

    expect(setTimeoutSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();

    setTimeoutSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  it("stops the default loading spinner under prefers-reduced-motion", async () => {
    const deferred = createDeferred<void>();
    const { container, unmount } = render(
      <StatusButton onClick={() => deferred.promise} />,
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button"));
    });

    const spinner = container.querySelector(".animate-spin");
    expect(spinner).not.toBeNull();
    expect(spinner?.classList.contains("motion-reduce:animate-none")).toBe(
      true,
    );

    unmount();
    deferred.resolve();
  });

  it("keeps keyboard focus while loading and announces the state", async () => {
    const deferred = createDeferred<void>();
    const { unmount } = render(
      <StatusButton onClick={() => deferred.promise} />,
    );
    const button = screen.getByRole("button");
    button.focus();

    await act(async () => {
      fireEvent.click(button);
    });

    expect(button.hasAttribute("disabled")).toBe(false);
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(document.activeElement).toBe(button);
    expect(screen.getByRole("status").textContent).toBe("Loading");

    unmount();
    deferred.resolve();
  });

  it("moves idle -> loading -> success -> idle on the happy path", async () => {
    vi.useFakeTimers();

    try {
      const deferred = createDeferred<void>();
      const onClick = vi.fn(() => deferred.promise);

      render(
        <StatusButton
          onClick={onClick}
          idleLabel="Idle label"
          loadingLabel="Loading label"
          successLabel="Success label"
          loadingDuration={100}
          successDuration={200}
        />,
      );

      expect(screen.getByText("Idle label")).toBeTruthy();

      fireEvent.click(screen.getByRole("button"));

      await act(async () => {
        deferred.resolve();
        await Promise.resolve();
      });

      expect(screen.queryByText("Success label")).toBeNull();

      await act(async () => {
        vi.advanceTimersByTime(100);
      });

      // The label renders twice on purpose: the visible animated span and the
      // aria-live announcement for screen readers.
      expect(screen.getAllByText("Success label").length).toBeGreaterThan(0);

      await act(async () => {
        vi.advanceTimersByTime(200);
      });

      expect(screen.getByText("Idle label")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });
});
