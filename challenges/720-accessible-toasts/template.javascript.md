```js index.js 
/**
 * Turns an empty element into an accessible toast area.
 * @param {HTMLElement} container
 * @param {{ duration?: number, max?: number }} config
 * @returns {{
 *   show: (message: string, options?: { type?: "info" | "error", duration?: number }) => number,
 *   dismiss: (id: number) => boolean,
 *   destroy: () => void,
 * }}
 */
export function createToaster(container, config = {}) {
  // TODO: Implement me
}
```

```js index.test.js 
import { createToaster } from "./index";

describe("createToaster", () => {
  let container;
  let outside;
  let toaster;

  const setup = (config) => {
    toaster = createToaster(container, config);
    return toaster;
  };
  const toastEl = (id) => container.querySelector(`[data-toast-id="${id}"]`);
  const dismissButton = (id) => toastEl(id).querySelector("button");
  const visibleIds = () =>
    [...container.querySelectorAll("[data-toast-id]")].map((el) => Number(el.dataset.toastId));
  const hover = (on) =>
    container.dispatchEvent(new MouseEvent(on ? "mouseenter" : "mouseleave"));

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = `<div id="toasts"></div><button id="outside">Save</button>`;
    container = document.getElementById("toasts");
    outside = document.getElementById("outside");
  });

  afterEach(() => {
    if (toaster) toaster.destroy();
    toaster = undefined;
    document.body.innerHTML = "";
    jest.useRealTimers();
  });

  test("creates an empty region with a polite and an assertive live region", () => {
    setup();

    expect(container.getAttribute("role")).toBe("region");
    expect(container.getAttribute("aria-label")).toBe("Notifications");
    const status = container.querySelector('[role="status"]');
    const alert = container.querySelector('[role="alert"]');
    expect(status.getAttribute("aria-live")).toBe("polite");
    expect(alert.getAttribute("aria-live")).toBe("assertive");
    expect(status.children).toHaveLength(0);
    expect(alert.children).toHaveLength(0);
  });

  test("shows info toasts in the polite region, with ids that count up", () => {
    setup();

    expect(toaster.show("Saved")).toBe(1);
    expect(toaster.show("Copied")).toBe(2);

    const status = container.querySelector('[role="status"]');
    expect([...status.children]).toEqual([toastEl(1), toastEl(2)]);
    expect(toastEl(1).querySelector(".toast-message").textContent).toBe("Saved");
    expect(toastEl(1).dataset.type).toBe("info");
    expect(container.querySelector('[role="alert"]').children).toHaveLength(0);
  });

  test("shows error toasts in the assertive region", () => {
    setup();

    const id = toaster.show("Upload failed", { type: "error" });

    const alert = container.querySelector('[role="alert"]');
    expect(alert.contains(toastEl(id))).toBe(true);
    expect(toastEl(id).dataset.type).toBe("error");
    expect(container.querySelector('[role="status"]').children).toHaveLength(0);
  });

  test("renders the message as text, not HTML", () => {
    setup();

    const id = toaster.show("<b>bold</b>");

    expect(toastEl(id).querySelector("b")).toBeNull();
    expect(toastEl(id).querySelector(".toast-message").textContent).toBe("<b>bold</b>");
  });

  test("every toast has a labelled dismiss button", () => {
    setup();

    const id = toaster.show("Saved");
    const button = dismissButton(id);

    expect(button.tagName).toBe("BUTTON");
    expect(button.getAttribute("type")).toBe("button");
    expect(button.getAttribute("aria-label")).toBe("Dismiss notification");
  });

  test("info toasts close after the default 5000ms", () => {
    setup();
    toaster.show("Saved");

    jest.advanceTimersByTime(4999);
    expect(visibleIds()).toEqual([1]);
    jest.advanceTimersByTime(1);
    expect(visibleIds()).toEqual([]);
  });

  test("uses the configured and per-toast durations", () => {
    setup({ duration: 1000 });
    toaster.show("short");
    toaster.show("long", { duration: 3000 });

    jest.advanceTimersByTime(1000);
    expect(visibleIds()).toEqual([2]);
    jest.advanceTimersByTime(2000);
    expect(visibleIds()).toEqual([]);
  });

  test("error toasts stay until dismissed unless given a duration", () => {
    setup();
    toaster.show("Upload failed", { type: "error" });
    toaster.show("Network lost", { type: "error", duration: 2000 });

    jest.advanceTimersByTime(2000);
    expect(visibleIds()).toEqual([1]);
    jest.advanceTimersByTime(60000);
    expect(visibleIds()).toEqual([1]);
  });

  test("a duration of 0 or Infinity keeps the toast open", () => {
    setup();
    toaster.show("zero", { duration: 0 });
    toaster.show("forever", { duration: Infinity });

    jest.advanceTimersByTime(60000);
    expect(visibleIds()).toEqual([1, 2]);
  });

  test("the dismiss button and dismiss(id) close a toast", () => {
    setup();
    toaster.show("one");
    toaster.show("two");

    dismissButton(1).click();
    expect(visibleIds()).toEqual([2]);

    expect(toaster.dismiss(2)).toBe(true);
    expect(visibleIds()).toEqual([]);
    expect(toaster.dismiss(2)).toBe(false);
    expect(toaster.dismiss(42)).toBe(false);
  });

  test("keeps at most max toasts, dropping the oldest", () => {
    setup({ max: 2 });
    toaster.show("one");
    toaster.show("two", { type: "error" });
    toaster.show("three");

    expect(visibleIds().sort()).toEqual([2, 3]);
    expect(toaster.dismiss(1)).toBe(false);
    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([2]);
  });

  test("hovering the region pauses every timer and leaving resumes the rest", () => {
    setup();
    toaster.show("first");
    jest.advanceTimersByTime(3000);
    toaster.show("second");

    hover(true);
    jest.advanceTimersByTime(20000);
    expect(visibleIds()).toEqual([1, 2]);

    hover(false);
    jest.advanceTimersByTime(1999);
    expect(visibleIds()).toEqual([1, 2]);
    jest.advanceTimersByTime(1);
    expect(visibleIds()).toEqual([2]);
    jest.advanceTimersByTime(3000);
    expect(visibleIds()).toEqual([]);
  });

  test("toasts shown while paused wait for the pause to end", () => {
    setup({ duration: 1000 });
    hover(true);
    toaster.show("waiting");

    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([1]);

    hover(false);
    jest.advanceTimersByTime(1000);
    expect(visibleIds()).toEqual([]);
  });

  test("focus inside the region pauses, moving focus out resumes", () => {
    setup({ duration: 1000 });
    toaster.show("one");
    toaster.show("two");

    dismissButton(1).focus();
    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([1, 2]);

    dismissButton(2).focus();
    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([1, 2]);

    outside.focus();
    jest.advanceTimersByTime(1000);
    expect(visibleIds()).toEqual([]);
  });

  test("stays paused while either hover or focus is still inside", () => {
    setup({ duration: 1000 });
    toaster.show("one");

    hover(true);
    dismissButton(1).focus();
    hover(false);
    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([1]);

    hover(true);
    outside.focus();
    jest.advanceTimersByTime(5000);
    expect(visibleIds()).toEqual([1]);

    hover(false);
    jest.advanceTimersByTime(1000);
    expect(visibleIds()).toEqual([]);
  });

  test("Escape inside a toast closes that toast only", () => {
    setup();
    toaster.show("one");
    toaster.show("two");

    toastEl(2).dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(visibleIds()).toEqual([1]);

    toastEl(1).dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    container.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(visibleIds()).toEqual([1]);
  });

  test("closing the focused toast moves focus to the next toast, else the previous", () => {
    setup();
    toaster.show("one");
    toaster.show("two");
    toaster.show("three");

    dismissButton(2).focus();
    dismissButton(2).click();
    expect(document.activeElement).toBe(dismissButton(3));

    document.activeElement.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    expect(visibleIds()).toEqual([1]);
    expect(document.activeElement).toBe(dismissButton(1));
  });

  test("closing a toast that does not hold focus leaves focus alone", () => {
    setup();
    toaster.show("one");
    toaster.show("two");

    dismissButton(1).focus();
    toaster.dismiss(2);
    expect(document.activeElement).toBe(dismissButton(1));
  });

  test("timers run again after the last focused toast is closed", () => {
    setup({ duration: 1000 });
    toaster.show("one", { type: "error" });

    dismissButton(1).focus();
    dismissButton(1).click();
    expect(visibleIds()).toEqual([]);

    toaster.show("two");
    jest.advanceTimersByTime(1000);
    expect(visibleIds()).toEqual([]);
  });

  test("destroy removes the toasts, live regions, attributes and timers", () => {
    setup();
    toaster.show("one");
    toaster.show("two", { type: "error" });

    toaster.destroy();

    expect(container.children).toHaveLength(0);
    expect(container.hasAttribute("role")).toBe(false);
    expect(container.hasAttribute("aria-label")).toBe(false);
    expect(jest.getTimerCount()).toBe(0);
    toaster = undefined;
  });
});
```


