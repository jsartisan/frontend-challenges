```js index.js 
/**
 * Adds an accessible tooltip to a trigger element.
 * @param {HTMLElement} trigger
 * @param {{ text: string, showDelay?: number, hideDelay?: number }} options
 * @returns {{ show: () => void, hide: () => void, isOpen: () => boolean, destroy: () => void }}
 */
export function createTooltip(trigger, options) {
  // TODO: Implement me
}
```

```js index.test.js 
import { createTooltip } from "./index";

describe("createTooltip", () => {
  let button;
  let instance;

  const tooltip = () => document.querySelector('[role="tooltip"]');
  const hover = (el) => el.dispatchEvent(new MouseEvent("mouseenter"));
  const leave = (el) => el.dispatchEvent(new MouseEvent("mouseleave"));
  const pressEscape = () =>
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  const visible = () => tooltip() !== null && tooltip().hidden === false;

  beforeEach(() => {
    jest.useFakeTimers();
    document.body.innerHTML = `
      <button id="save">Save</button>
      <button id="other">Other</button>
    `;
    button = document.getElementById("save");
  });

  afterEach(() => {
    if (instance) instance.destroy();
    instance = undefined;
    document.body.innerHTML = "";
    jest.useRealTimers();
  });

  test("creates a hidden tooltip linked with aria-describedby", () => {
    instance = createTooltip(button, { text: "Save your changes" });

    const tip = tooltip();
    expect(tip).not.toBeNull();
    expect(tip.textContent).toBe("Save your changes");
    expect(tip.hidden).toBe(true);
    expect(tip.id).not.toBe("");
    expect(button.getAttribute("aria-describedby")).toBe(tip.id);
    expect(instance.isOpen()).toBe(false);
  });

  test("keeps existing aria-describedby ids and restores them on destroy", () => {
    button.setAttribute("aria-describedby", "hint");
    instance = createTooltip(button, { text: "Save" });

    const ids = button.getAttribute("aria-describedby").split(" ");
    expect(ids).toEqual(["hint", tooltip().id]);

    instance.destroy();
    instance = undefined;
    expect(button.getAttribute("aria-describedby")).toBe("hint");
  });

  test("two tooltips get different ids", () => {
    const other = document.getElementById("other");
    const a = createTooltip(button, { text: "A" });
    const b = createTooltip(other, { text: "B" });

    const idA = button.getAttribute("aria-describedby");
    const idB = other.getAttribute("aria-describedby");
    expect(idA).not.toBe(idB);
    expect(document.getElementById(idA).textContent).toBe("A");
    expect(document.getElementById(idB).textContent).toBe("B");
    a.destroy();
    b.destroy();
  });

  test("shows on hover only after the show delay", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });

    hover(button);
    jest.advanceTimersByTime(299);
    expect(visible()).toBe(false);
    jest.advanceTimersByTime(1);
    expect(visible()).toBe(true);
    expect(instance.isOpen()).toBe(true);
  });

  test("uses 300ms show delay by default", () => {
    instance = createTooltip(button, { text: "Save" });

    hover(button);
    jest.advanceTimersByTime(299);
    expect(visible()).toBe(false);
    jest.advanceTimersByTime(1);
    expect(visible()).toBe(true);
  });

  test("leaving before the delay cancels the show", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });

    hover(button);
    jest.advanceTimersByTime(200);
    leave(button);
    jest.advanceTimersByTime(1000);
    expect(visible()).toBe(false);
  });

  test("hides after the hide delay when the pointer leaves", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 0, hideDelay: 100 });

    hover(button);
    jest.advanceTimersByTime(0);
    expect(visible()).toBe(true);

    leave(button);
    jest.advanceTimersByTime(99);
    expect(visible()).toBe(true);
    jest.advanceTimersByTime(1);
    expect(visible()).toBe(false);
  });

  test("stays open while the pointer moves onto the tooltip", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 0, hideDelay: 100 });

    hover(button);
    jest.advanceTimersByTime(0);
    leave(button);
    jest.advanceTimersByTime(50);
    hover(tooltip());
    jest.advanceTimersByTime(500);
    expect(visible()).toBe(true);

    leave(tooltip());
    jest.advanceTimersByTime(100);
    expect(visible()).toBe(false);
  });

  test("moving back from the tooltip to the trigger keeps it open", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 0, hideDelay: 100 });

    hover(button);
    jest.advanceTimersByTime(0);
    leave(button);
    hover(tooltip());
    leave(tooltip());
    jest.advanceTimersByTime(50);
    hover(button);
    jest.advanceTimersByTime(500);
    expect(visible()).toBe(true);
  });

  test("shows right away on focus and hides on blur", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });

    button.focus();
    expect(visible()).toBe(true);

    button.blur();
    expect(visible()).toBe(false);
  });

  test("stays open while focused even if the pointer leaves", () => {
    instance = createTooltip(button, { text: "Save" });

    button.focus();
    hover(button);
    leave(button);
    jest.advanceTimersByTime(1000);
    expect(visible()).toBe(true);
  });

  test("stays open on blur while the pointer is still over the trigger", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 0 });

    hover(button);
    button.focus();
    button.blur();
    jest.advanceTimersByTime(1000);
    expect(visible()).toBe(true);
  });

  test("Escape hides it without moving focus", () => {
    instance = createTooltip(button, { text: "Save" });

    button.focus();
    expect(visible()).toBe(true);
    pressEscape();
    expect(visible()).toBe(false);
    expect(document.activeElement).toBe(button);
  });

  test("Escape cancels a pending show", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });

    hover(button);
    jest.advanceTimersByTime(100);
    pressEscape();
    jest.advanceTimersByTime(1000);
    expect(visible()).toBe(false);
  });

  test("hovering again after Escape shows it again", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });

    hover(button);
    jest.advanceTimersByTime(300);
    pressEscape();
    leave(button);
    hover(button);
    jest.advanceTimersByTime(300);
    expect(visible()).toBe(true);
  });

  test("show and hide work by hand", () => {
    instance = createTooltip(button, { text: "Save" });

    instance.show();
    expect(visible()).toBe(true);
    expect(instance.isOpen()).toBe(true);
    instance.hide();
    expect(visible()).toBe(false);
    expect(instance.isOpen()).toBe(false);
  });

  test("destroy removes the tooltip and stops listening", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 0 });
    instance.destroy();
    instance = undefined;

    expect(tooltip()).toBeNull();
    expect(button.hasAttribute("aria-describedby")).toBe(false);

    hover(button);
    button.focus();
    jest.advanceTimersByTime(1000);
    expect(tooltip()).toBeNull();
  });

  test("destroy clears a pending show", () => {
    instance = createTooltip(button, { text: "Save", showDelay: 300 });
    hover(button);
    instance.destroy();
    instance = undefined;

    expect(() => jest.advanceTimersByTime(1000)).not.toThrow();
    expect(tooltip()).toBeNull();
  });
});
```


