"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  PencilIcon,
  RepeatIcon,
  TrashIcon,
} from "lucide-react";

import { OpenDropdownMenu } from "@/components/facet-specimens/dropdown-menu";
import { LeadPair } from "@/components/facet-specimens/lead-pair";
import { Button } from "@/registry/facet/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/registry/facet/ui/dropdown-menu";
import { Input } from "@/registry/facet/ui/input";

type Take = { id: number; name: string; length: string };

const initialTakes: readonly Take[] = [
  { id: 7, name: "Take 7", length: "3:42" },
  { id: 6, name: "Take 6", length: "3:39" },
  { id: 5, name: "Take 5", length: "0:48" },
];

/**
 * One take's menu. Its actions work on the card's takes, and the open menu
 * takes the keys its rows show: R renames, ⌘D (Ctrl+D) duplicates, ⌫ or
 * Delete deletes. Rename waits for the menu to finish closing, focus back
 * on its key, before it opens the row's name field, so the menu handing
 * focus back never ends the rename it started.
 */
function TakeMenu({
  take,
  onRename,
  onDuplicate,
  onDelete,
  finalFocus,
  triggerRef,
}: {
  take: Take;
  onRename: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  /** Where focus goes as the menu closes; the trigger unless it says. */
  finalFocus: () => HTMLElement | boolean;
  triggerRef: (node: HTMLButtonElement | null) => void;
}) {
  const [open, setOpen] = useState(false);
  const [loop, setLoop] = useState(false);
  const [format, setFormat] = useState("flac");
  const renameOnClose = useRef(false);

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };
  const rename = () => {
    renameOnClose.current = true;
  };

  return (
    <DropdownMenu
      open={open}
      onOpenChange={setOpen}
      onOpenChangeComplete={(isOpen) => {
        if (isOpen || !renameOnClose.current) return;
        renameOnClose.current = false;
        onRename();
      }}
    >
      <DropdownMenuTrigger
        ref={triggerRef}
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={`Options for ${take.name}`}
          />
        }
      >
        <EllipsisIcon aria-hidden="true" className="size-4.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-52"
        finalFocus={finalFocus}
        onKeyDown={(event) => {
          if (event.altKey) return;
          const command = event.metaKey || event.ctrlKey;
          const key = event.key.toLowerCase();
          if (!command && !event.shiftKey && key === "r") {
            event.preventDefault();
            run(rename);
          } else if (command && key === "d") {
            event.preventDefault();
            run(onDuplicate);
          } else if (
            !command &&
            (event.key === "Backspace" || event.key === "Delete")
          ) {
            event.preventDefault();
            run(onDelete);
          }
        }}
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel>{take.name}</DropdownMenuLabel>
          <DropdownMenuItem onClick={rename}>
            <PencilIcon aria-hidden="true" />
            Rename
            <DropdownMenuShortcut>R</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onDuplicate}>
            <CopyIcon aria-hidden="true" />
            Duplicate
            <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <DownloadIcon aria-hidden="true" />
              Export as
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
              <DropdownMenuRadioGroup value={format} onValueChange={setFormat}>
                <DropdownMenuRadioItem value="wav">WAV</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="flac">FLAC</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="mp3">MP3</DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
          </DropdownMenuSub>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={loop} onCheckedChange={setLoop}>
          <RepeatIcon aria-hidden="true" />
          Loop playback
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={onDelete}>
          <TrashIcon aria-hidden="true" />
          Delete take
          <DropdownMenuShortcut>⌫</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** A take's name, editable in place while it is renamed. */
function TakeName({
  take,
  renaming,
  inputRef,
  onCommit,
}: {
  take: Take;
  renaming: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onCommit: (name: string | null) => void;
}) {
  if (!renaming) return <span className="font-medium">{take.name}</span>;

  return <NameField take={take} inputRef={inputRef} onCommit={onCommit} />;
}

/** The field a rename edits; it commits once, on Enter, Escape or blur. */
function NameField({
  take,
  inputRef,
  onCommit,
}: {
  take: Take;
  inputRef: RefObject<HTMLInputElement | null>;
  onCommit: (name: string | null) => void;
}) {
  const done = useRef(false);
  const commit = (name: string | null) => {
    if (done.current) return;
    done.current = true;
    onCommit(name);
  };

  return (
    <Input
      ref={inputRef}
      autoFocus
      defaultValue={take.name}
      aria-label={`Rename ${take.name}`}
      className="h-7 w-32 font-medium"
      onFocus={(event) => event.currentTarget.select()}
      onBlur={(event) => commit(event.currentTarget.value)}
      onKeyDown={(event) => {
        if (event.key === "Enter") commit(event.currentTarget.value);
        if (event.key === "Escape") commit(null);
      }}
    />
  );
}

/**
 * The takes on a card, each row ending on its menu's key: a 36px ghost key
 * with an 18px ellipsis, a target the size of a large Button rather than a
 * glyph at the row's far edge. A row gives its take's length alone, as the
 * frozen card beside it does, so the open menu and the pressed key are all
 * that tell the two apart. The menu's actions work on the card: Rename
 * edits the name in place, Duplicate adds "Take 7 copy" under it, Delete
 * take removes the row; once the takes differ from the session's, a quiet
 * "restore takes" under the card puts them back.
 */
function Scene() {
  const [takes, setTakes] = useState<readonly Take[]>(initialTakes);
  const [renaming, setRenaming] = useState<number | null>(null);
  const nextId = useRef(100);
  const triggers = useRef(new Map<number, HTMLButtonElement>());
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);
  const changed = takes !== initialTakes;

  const pendingFocus = useRef<number | null>(null);

  // Focus a row's menu key once it is back in place of the name field.
  useEffect(() => {
    if (renaming !== null || pendingFocus.current === null) return;
    triggers.current.get(pendingFocus.current)?.focus();
    pendingFocus.current = null;
  }, [renaming]);

  const commitRename = (id: number, name: string | null) => {
    const trimmed = name?.trim();
    if (trimmed) {
      setTakes((current) =>
        current.map((take) =>
          take.id === id && take.name !== trimmed
            ? { ...take, name: trimmed }
            : take,
        ),
      );
    }
    pendingFocus.current = id;
    setRenaming(null);
  };

  const duplicate = (source: Take) => {
    setTakes((current) => {
      const index = current.findIndex((take) => take.id === source.id);
      const copy = {
        ...source,
        id: nextId.current++,
        name: `${source.name} copy`,
      };
      return [
        ...current.slice(0, index + 1),
        copy,
        ...current.slice(index + 1),
      ];
    });
  };

  const remove = (id: number) => {
    setTakes((current) => current.filter((take) => take.id !== id));
  };

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-2">
      <ul
        ref={panelRef}
        tabIndex={-1}
        aria-label="Takes"
        className="bevel-panel relative grid w-full bg-card p-2 text-sm outline-none [--bevel:var(--bevel-sm)] not-dark:[--bevel-panel-face:var(--card)]"
      >
        {takes.map((take) => (
          <li key={take.id} className="flex items-center gap-3 py-1 ps-2">
            <TakeName
              take={take}
              renaming={renaming === take.id}
              inputRef={inputRef}
              onCommit={(name) => commitRename(take.id, name)}
            />
            <span className="font-mono text-muted-foreground tabular-nums">
              {take.length}
            </span>
            <span className="ms-auto">
              <TakeMenu
                take={take}
                onRename={() => setRenaming(take.id)}
                onDuplicate={() => duplicate(take)}
                onDelete={() => remove(take.id)}
                // Deleted, the key is gone, so focus goes to the card.
                finalFocus={() =>
                  triggers.current.get(take.id)?.isConnected
                    ? true
                    : (panelRef.current ?? true)
                }
                triggerRef={(node) => {
                  if (node) triggers.current.set(take.id, node);
                  else triggers.current.delete(take.id);
                }}
              />
            </span>
          </li>
        ))}
        {takes.length === 0 ? (
          <li className="py-2.5 ps-2 text-muted-foreground">No takes</li>
        ) : null}
      </ul>
      {changed ? (
        <button
          type="button"
          onClick={() => {
            setRenaming(null);
            setTakes(initialTakes);
          }}
          className="-mx-2 inline-flex min-h-7 items-center px-2 font-mono text-xs text-muted-foreground lowercase transition-colors outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-solid"
        >
          restore takes
        </button>
      ) : null}
    </div>
  );
}

export default function Preview() {
  return (
    <LeadPair
      live={<Scene />}
      action="open take 7’s menu"
      open={<OpenDropdownMenu trigger="icon" />}
    />
  );
}
