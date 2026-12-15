// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactElement } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  waitFor,
} from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { Badge } from "@/registry/facet/ui/badge";
import { Button } from "@/registry/facet/ui/button";
import { Dialog, DialogTrigger } from "@/registry/facet/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/registry/facet/ui/dropdown-menu";
import { Popover, PopoverTrigger } from "@/registry/facet/ui/popover";
import { Select, SelectTrigger, SelectValue } from "@/registry/facet/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/registry/facet/ui/tabs";
import { Toggle } from "@/registry/facet/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/registry/facet/ui/toggle-group";

beforeAll(() => {
  // jsdom has no PointerEvent; React reads isPrimary and button off it.
  class PointerEventPolyfill extends MouseEvent {
    isPrimary: boolean;
    pointerId: number;
    pointerType: string;

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.isPrimary = init.isPrimary ?? true;
      this.pointerId = init.pointerId ?? 1;
      this.pointerType = init.pointerType ?? "mouse";
    }
  }

  vi.stubGlobal("PointerEvent", PointerEventPolyfill);
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

/**
 * Every Facet key draws its press from `:active` and from `data-pressing`,
 * which `useHeldPress` holds from the pointer going down until the click.
 * On a phone, Safari lets `:active` go at the lift and clicks only later,
 * so without the hold a key bobbed up between the touch and the click.
 */
const keys: [string, () => ReactElement][] = [
  ["Button", () => <Button>Save</Button>],
  [
    "Popover trigger",
    () => (
      <Popover>
        <PopoverTrigger render={<Button />}>Save</PopoverTrigger>
      </Popover>
    ),
  ],
  [
    "Dialog trigger",
    () => (
      <Dialog>
        <DialogTrigger render={<Button />}>Save</DialogTrigger>
      </Dialog>
    ),
  ],
  [
    "Dropdown Menu trigger",
    () => (
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button />}>Save</DropdownMenuTrigger>
      </DropdownMenu>
    ),
  ],
  ["Toggle", () => <Toggle aria-label="Save">Save</Toggle>],
  [
    "Toggle Group item",
    () => (
      <ToggleGroup aria-label="Pick">
        <ToggleGroupItem value="save">Save</ToggleGroupItem>
      </ToggleGroup>
    ),
  ],
  [
    "Tabs trigger",
    () => (
      <Tabs defaultValue="other">
        <TabsList>
          <TabsTrigger value="other">Other</TabsTrigger>
          <TabsTrigger value="save">Save</TabsTrigger>
        </TabsList>
      </Tabs>
    ),
  ],
  [
    "Select trigger",
    () => (
      <Select>
        <SelectTrigger aria-label="Save">
          <SelectValue placeholder="Save" />
        </SelectTrigger>
      </Select>
    ),
  ],
  ["Badge link", () => <Badge render={<a href="#save" />}>Save</Badge>],
];

function renderKey(ui: () => ReactElement) {
  const { container, unmount } = render(ui());
  const key = Array.from(
    container.querySelectorAll<HTMLElement>("button, a"),
  ).find((node) => node.textContent?.includes("Save"));
  if (!key) throw new Error("no key labelled Save");
  return { key, unmount };
}

const touch = { pointerType: "touch", isPrimary: true, button: 0 };
const pressing = (key: HTMLElement) => key.hasAttribute("data-pressing");

describe.each(keys)("%s holds its press", (_name, ui) => {
  it("from the touch through Safari's late click", async () => {
    const { key } = renderKey(ui);
    // A link navigating would take jsdom off the page.
    key.addEventListener("click", (event) => event.preventDefault());

    fireEvent.pointerDown(key, touch);
    expect(pressing(key)).toBe(true);

    // Safari lifts the finger, then sends the mouse events and the click.
    fireEvent.pointerUp(key, touch);
    expect(pressing(key)).toBe(true);
    fireEvent.mouseDown(key);
    fireEvent.mouseUp(key);
    expect(pressing(key)).toBe(true);

    fireEvent.click(key);
    // A popup trigger lets go once its popup holds it down.
    await waitFor(() => expect(pressing(key)).toBe(false));
    if (key.hasAttribute("aria-haspopup")) {
      expect(key.getAttribute("aria-expanded")).toBe("true");
    }
  });

  it("and lets go when the press is cancelled, as a scroll does", () => {
    const { key } = renderKey(ui);

    fireEvent.pointerDown(key, touch);
    fireEvent.pointerCancel(key, touch);
    expect(pressing(key)).toBe(false);
  });

  it("and lets go when released off the key", () => {
    const { key } = renderKey(ui);

    fireEvent.pointerDown(key, touch);
    fireEvent.pointerUp(document.body, { ...touch, clientX: 50, clientY: 50 });
    expect(pressing(key)).toBe(false);
  });

  it("and lets go if no click follows the release", () => {
    vi.useFakeTimers();
    const { key } = renderKey(ui);

    fireEvent.pointerDown(key, touch);
    fireEvent.pointerUp(key, touch);
    act(() => vi.advanceTimersByTime(1000));
    expect(pressing(key)).toBe(false);
  });

  it("but not for a secondary button", () => {
    const { key } = renderKey(ui);

    fireEvent.pointerDown(key, { button: 2 });
    expect(pressing(key)).toBe(false);
  });

  it("and stops listening when it unmounts mid-press", () => {
    vi.useFakeTimers();
    const remove = vi.spyOn(window, "removeEventListener");
    const { key, unmount } = renderKey(ui);

    fireEvent.pointerDown(key, touch);
    fireEvent.pointerUp(key, touch);
    unmount();

    expect(remove).toHaveBeenCalledWith(
      "pointercancel",
      expect.any(Function),
      true,
    );
    expect(vi.getTimerCount()).toBe(0);
    remove.mockRestore();
  });
});

it("runs a caller's own handlers, and a prevented press is not held", () => {
  const onPointerDown = vi.fn((event: { preventDefault(): void }) =>
    event.preventDefault(),
  );
  const onClick = vi.fn();
  const { getByRole } = render(
    <Button onPointerDown={onPointerDown} onClick={onClick}>
      Save
    </Button>,
  );
  const key = getByRole("button");

  fireEvent.pointerDown(key, touch);
  fireEvent.click(key);

  expect(onPointerDown).toHaveBeenCalledOnce();
  expect(onClick).toHaveBeenCalledOnce();
  expect(pressing(key)).toBe(false);
});

it("a trigger hands its press to its open popup", async () => {
  const { key } = renderKey(keys[1][1]);

  fireEvent.pointerDown(key, touch);
  fireEvent.pointerUp(key, touch);
  fireEvent.click(key);

  // Drawn pressed by `aria-expanded` from the render that opens it.
  expect(key.getAttribute("aria-expanded")).toBe("true");
  await waitFor(() => expect(pressing(key)).toBe(false));
});

/**
 * Select and Dropdown Menu open from the mousedown a frame later, which on
 * a phone lands after the click, so the key stays held over the frames
 * between rather than rising before the popup holds it down.
 */
describe.each([
  ["Select trigger", keys[7][1]],
  ["Dropdown Menu trigger", keys[3][1]],
])("%s", (_name, ui) => {
  it("stays held from the click until its popup opens", async () => {
    const { key } = renderKey(ui);

    fireEvent.pointerDown(key, touch);
    fireEvent.pointerUp(key, touch);
    fireEvent.mouseDown(key);
    fireEvent.mouseUp(key);
    fireEvent.click(key);
    expect(key.getAttribute("aria-expanded")).toBe("false");
    expect(pressing(key)).toBe(true);

    await waitFor(() => expect(key.getAttribute("aria-expanded")).toBe("true"));
    await waitFor(() => expect(pressing(key)).toBe(false));
  });
});

it("lets go of a popup trigger whose popup never opens", () => {
  vi.useFakeTimers();
  const { key } = renderKey(() => (
    <Select open={false}>
      <SelectTrigger aria-label="Save">
        <SelectValue placeholder="Save" />
      </SelectTrigger>
    </Select>
  ));

  fireEvent.pointerDown(key, touch);
  fireEvent.pointerUp(key, touch);
  fireEvent.click(key);
  expect(pressing(key)).toBe(true);

  act(() => vi.advanceTimersByTime(500));
  expect(pressing(key)).toBe(false);
  expect(vi.getTimerCount()).toBe(0);
});

/**
 * Each Facet file carries its own copy, so one installs without the others;
 * the copies must stay the same hook.
 */
it("every copy of useHeldPress is the same", () => {
  const read = (name: string) => {
    const source = readFileSync(
      join(process.cwd(), "registry/facet/ui", `${name}.tsx`),
      "utf8",
    );
    const start = source.indexOf("const clickGraceMs");
    const end = source.indexOf(
      "\n}\n",
      source.indexOf("function useHeldPress"),
    );
    expect(start, name).toBeGreaterThan(-1);
    return source.slice(start, end);
  };
  const button = read("button");

  for (const name of [
    "badge",
    "dropdown-menu",
    "popover",
    "select",
    "tabs",
    "toggle",
  ]) {
    expect(read(name), name).toBe(button);
  }
});

/**
 * Server Components render Button and Badge and call `buttonVariants()`,
 * as shadcn's own allow, so neither may become a client module; there they
 * leave the press to `:active`.
 */
it("Button and Badge stay usable from Server Components", () => {
  for (const name of ["button", "badge"]) {
    const source = readFileSync(
      join(process.cwd(), "registry/facet/ui", `${name}.tsx`),
      "utf8",
    );
    expect(source, name).not.toMatch(/^\s*["']use client["']/);
  }
});
