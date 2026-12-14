```js index.js 
/**
 * Turns an empty element into an accessible slider.
 * @param {HTMLElement} element
 * @param {{
 *   min?: number,
 *   max?: number,
 *   step?: number,
 *   value?: number,
 *   label?: string,
 *   formatValue?: (value: number) => string,
 *   onChange?: (value: number) => void,
 * }} config
 * @returns {{ getValue: () => number, setValue: (value: number) => void, destroy: () => void }}
 */
export function createSlider(element, config = {}) {
  // TODO: Implement me
}
```

```js index.test.js 
import { createSlider } from "./index";

describe("createSlider", () => {
  let el;
  let changes;
  let instance;

  const setup = (config = {}) => {
    instance = createSlider(el, { onChange: (v) => changes.push(v), ...config });
    return instance;
  };
  const press = (key) => {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    el.dispatchEvent(event);
    return event;
  };
  const now = () => el.getAttribute("aria-valuenow");

  beforeEach(() => {
    changes = [];
    document.body.innerHTML = `<div id="volume"></div>`;
    el = document.getElementById("volume");
  });

  afterEach(() => {
    if (instance) instance.destroy();
    instance = undefined;
    document.body.innerHTML = "";
  });

  test("sets role, range and focusability with defaults", () => {
    setup();

    expect(el.getAttribute("role")).toBe("slider");
    expect(el.tabIndex).toBe(0);
    expect(el.getAttribute("aria-valuemin")).toBe("0");
    expect(el.getAttribute("aria-valuemax")).toBe("100");
    expect(now()).toBe("0");
    expect(el.getAttribute("aria-orientation")).toBe("horizontal");
    expect(instance.getValue()).toBe(0);
  });

  test("uses the given range, start value and label", () => {
    setup({ min: 10, max: 50, value: 30, label: "Volume" });

    expect(el.getAttribute("aria-valuemin")).toBe("10");
    expect(el.getAttribute("aria-valuemax")).toBe("50");
    expect(now()).toBe("30");
    expect(el.getAttribute("aria-label")).toBe("Volume");
  });

  test("does not add aria-label or aria-valuetext when not asked", () => {
    setup({ value: 5 });

    expect(now()).toBe("5");
    expect(el.hasAttribute("aria-label")).toBe(false);
    expect(el.hasAttribute("aria-valuetext")).toBe(false);
  });

  test("clamps and snaps the start value without calling onChange", () => {
    setup({ min: 0, max: 10, step: 2, value: 99 });
    expect(instance.getValue()).toBe(10);
    instance.destroy();

    setup({ min: 0, max: 10, step: 2, value: 3.2 });
    expect(instance.getValue()).toBe(4);
    instance.destroy();

    setup({ min: 0, max: 10, step: 2, value: -5 });
    expect(instance.getValue()).toBe(0);
    expect(changes).toEqual([]);
  });

  test("arrow keys move by one step", () => {
    setup({ value: 50, step: 5 });

    expect(press("ArrowRight").defaultPrevented).toBe(true);
    expect(now()).toBe("55");
    press("ArrowUp");
    expect(now()).toBe("60");
    expect(press("ArrowLeft").defaultPrevented).toBe(true);
    expect(now()).toBe("55");
    press("ArrowDown");
    expect(now()).toBe("50");
    expect(changes).toEqual([55, 60, 55, 50]);
  });

  test("Home and End jump to the ends", () => {
    setup({ min: -20, max: 20, value: 0 });

    expect(press("End").defaultPrevented).toBe(true);
    expect(now()).toBe("20");
    expect(press("Home").defaultPrevented).toBe(true);
    expect(now()).toBe("-20");
    expect(changes).toEqual([20, -20]);
  });

  test("PageUp and PageDown move by a tenth of the range", () => {
    setup({ min: 0, max: 200, step: 1, value: 100 });

    expect(press("PageUp").defaultPrevented).toBe(true);
    expect(now()).toBe("120");
    expect(press("PageDown").defaultPrevented).toBe(true);
    press("PageDown");
    expect(now()).toBe("80");
  });

  test("PageUp moves at least one step and stays on the step grid", () => {
    setup({ min: 0, max: 10, step: 3, value: 0 });

    press("PageUp");
    expect(now()).toBe("3");
    instance.destroy();

    setup({ min: 0, max: 100, step: 3, value: 0 });
    press("PageUp");
    expect(now()).toBe("9");
  });

  test("never goes past the ends and does not report a change there", () => {
    setup({ min: 0, max: 10, value: 10 });

    press("ArrowRight");
    press("PageUp");
    press("End");
    expect(now()).toBe("10");
    expect(changes).toEqual([]);

    press("Home");
    press("ArrowLeft");
    press("PageDown");
    expect(now()).toBe("0");
    expect(changes).toEqual([0]);
  });

  test("handles decimal steps without floating point noise", () => {
    setup({ min: 0, max: 1, step: 0.1, value: 0 });

    press("ArrowRight");
    press("ArrowRight");
    press("ArrowRight");
    expect(instance.getValue()).toBe(0.3);
    expect(now()).toBe("0.3");
  });

  test("other keys are left alone", () => {
    setup({ value: 5 });

    const event = press("Tab");
    expect(event.defaultPrevented).toBe(false);
    expect(press("a").defaultPrevented).toBe(false);
    expect(now()).toBe("5");
    expect(changes).toEqual([]);
  });

  test("formatValue sets aria-valuetext and keeps it in sync", () => {
    setup({ min: 0, max: 100, value: 40, formatValue: (v) => `${v} percent` });

    expect(el.getAttribute("aria-valuetext")).toBe("40 percent");
    press("ArrowRight");
    expect(el.getAttribute("aria-valuetext")).toBe("41 percent");
    instance.setValue(90);
    expect(el.getAttribute("aria-valuetext")).toBe("90 percent");
  });

  test("setValue clamps, snaps, updates and reports changes", () => {
    setup({ min: 0, max: 50, step: 10, value: 20 });

    instance.setValue(34);
    expect(instance.getValue()).toBe(30);
    expect(now()).toBe("30");

    instance.setValue(500);
    expect(now()).toBe("50");

    instance.setValue(46);
    expect(changes).toEqual([30, 50]);
  });

  test("setValue ignores values that are not numbers", () => {
    setup({ value: 7 });

    instance.setValue(NaN);
    instance.setValue("abc");
    expect(instance.getValue()).toBe(7);
    expect(changes).toEqual([]);
  });

  test("works without onChange", () => {
    instance = createSlider(el, { value: 1 });

    expect(() => press("ArrowRight")).not.toThrow();
    expect(now()).toBe("2");
  });

  test("destroy stops keyboard handling", () => {
    setup({ value: 5 });
    instance.destroy();

    const event = press("ArrowRight");
    expect(event.defaultPrevented).toBe(false);
    expect(now()).toBe("5");
    expect(changes).toEqual([]);
  });
});
```


