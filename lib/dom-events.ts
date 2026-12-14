type ModifierState = Pick<
  KeyboardEvent,
  "altKey" | "ctrlKey" | "metaKey" | "shiftKey"
>;

const typingTargetSelector = [
  "input",
  "select",
  "textarea",
  "[contenteditable='']",
  "[contenteditable='true']",
  "[role='textbox']",
].join(",");

/**
 * A primary-button click with no modifier: the one a link handler may take
 * over. Anything else (a new tab, a download, a context click) belongs to the
 * browser.
 */
export function isPlainPrimaryClick(
  event: ModifierState & { button: number; defaultPrevented: boolean },
) {
  return (
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/** Held with a key, these make it a browser or OS shortcut, not ours. */
export function hasCommandModifier(event: ModifierState) {
  return event.metaKey || event.ctrlKey || event.altKey;
}

/** The key goes into a field the reader is typing in. */
export function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof Element && target.closest(typingTargetSelector) !== null
  );
}
