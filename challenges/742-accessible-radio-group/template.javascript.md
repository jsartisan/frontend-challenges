```js index.js 
/**
 * Turns a list of option elements into an accessible radio group.
 * @param {HTMLElement} element
 * @param {{
 *   label?: string,
 *   value?: string,
 *   onChange?: (value: string) => void,
 * }} config
 * @returns {{ getValue: () => string | null, setValue: (value: string) => void, destroy: () => void }}
 */
export function createRadioGroup(element, config = {}) {
  // TODO: Implement me
}
```

```js index.test.js 
import { createRadioGroup } from "./index";

describe("createRadioGroup", () => {
  let group;
  let changes;
  let instance;

  const setup = (config = {}) => {
    instance = createRadioGroup(group, { onChange: (v) => changes.push(v), ...config });
    return instance;
  };
  const option = (value) => group.querySelector(`[data-value="${value}"]`);
  const press = (target, key) => {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event;
  };
  const checked = () =>
    Array.from(group.querySelectorAll('[aria-checked="true"]')).map((o) => o.dataset.value);
  const tabStops = () =>
    Array.from(group.querySelectorAll("[data-value]"))
      .filter((o) => o.tabIndex === 0)
      .map((o) => o.dataset.value);

  beforeEach(() => {
    changes = [];
    document.body.innerHTML = `
      <div id="size">
        <div data-value="s">Small</div>
        <div data-value="m">Medium</div>
        <div data-value="l" data-disabled>Large</div>
        <div data-value="xl">Extra large</div>
      </div>
      <button id="outside">Outside</button>
    `;
    group = document.getElementById("size");
  });

  afterEach(() => {
    if (instance) instance.destroy();
    instance = undefined;
    document.body.innerHTML = "";
  });

  test("sets the group and option roles", () => {
    setup({ label: "T-shirt size" });

    expect(group.getAttribute("role")).toBe("radiogroup");
    expect(group.getAttribute("aria-label")).toBe("T-shirt size");
    group.querySelectorAll("[data-value]").forEach((o) => {
      expect(o.getAttribute("role")).toBe("radio");
    });
  });

  test("does not add aria-label when no label is given", () => {
    setup();
    expect(group.getAttribute("role")).toBe("radiogroup");
    expect(group.hasAttribute("aria-label")).toBe(false);
  });

  test("marks disabled options with aria-disabled", () => {
    setup();

    expect(option("l").getAttribute("aria-disabled")).toBe("true");
    expect(option("s").hasAttribute("aria-disabled")).toBe(false);
    expect(option("m").hasAttribute("aria-disabled")).toBe(false);
  });

  test("with no value, nothing is checked and the first enabled option is the tab stop", () => {
    setup();

    expect(instance.getValue()).toBe(null);
    expect(checked()).toEqual([]);
    group.querySelectorAll("[data-value]").forEach((o) => {
      expect(o.getAttribute("aria-checked")).toBe("false");
    });
    expect(tabStops()).toEqual(["s"]);
    expect(option("m").tabIndex).toBe(-1);
  });

  test("first enabled option is the tab stop even when the first option is disabled", () => {
    option("s").setAttribute("data-disabled", "");
    setup();

    expect(tabStops()).toEqual(["m"]);
    expect(option("s").tabIndex).toBe(-1);
  });

  test("the start value is checked and is the only tab stop, without onChange", () => {
    setup({ value: "xl" });

    expect(instance.getValue()).toBe("xl");
    expect(checked()).toEqual(["xl"]);
    expect(tabStops()).toEqual(["xl"]);
    expect(changes).toEqual([]);
  });

  test("an unknown or disabled start value checks nothing", () => {
    setup({ value: "xxl" });
    expect(instance.getValue()).toBe(null);
    instance.destroy();

    setup({ value: "l" });
    expect(instance.getValue()).toBe(null);
    expect(checked()).toEqual([]);
    expect(tabStops()).toEqual(["s"]);
  });

  test("ArrowDown and ArrowRight move focus to the next option and check it", () => {
    setup({ value: "s" });
    option("s").focus();

    expect(press(option("s"), "ArrowDown").defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(option("m"));
    expect(checked()).toEqual(["m"]);
    expect(tabStops()).toEqual(["m"]);

    expect(press(option("m"), "ArrowRight").defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(option("xl"));
    expect(checked()).toEqual(["xl"]);
    expect(changes).toEqual(["m", "xl"]);
  });

  test("ArrowUp and ArrowLeft move to the previous option", () => {
    setup({ value: "xl" });
    option("xl").focus();

    expect(press(option("xl"), "ArrowUp").defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(option("m"));
    expect(press(option("m"), "ArrowLeft").defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(option("s"));
    expect(changes).toEqual(["m", "s"]);
  });

  test("arrow keys skip disabled options", () => {
    setup({ value: "m" });

    press(option("m"), "ArrowDown");
    expect(instance.getValue()).toBe("xl");
    press(option("xl"), "ArrowUp");
    expect(instance.getValue()).toBe("m");
    expect(option("l").getAttribute("aria-checked")).toBe("false");
  });

  test("arrow keys wrap around at both ends", () => {
    setup({ value: "xl" });

    press(option("xl"), "ArrowDown");
    expect(instance.getValue()).toBe("s");
    expect(document.activeElement).toBe(option("s"));

    press(option("s"), "ArrowUp");
    expect(instance.getValue()).toBe("xl");
    expect(document.activeElement).toBe(option("xl"));
  });

  test("arrow keys work when nothing is checked yet", () => {
    setup();

    press(option("s"), "ArrowDown");
    expect(instance.getValue()).toBe("m");
    expect(changes).toEqual(["m"]);
  });

  test("Space checks the focused option if it is not checked", () => {
    setup();
    option("s").focus();

    expect(press(option("s"), " ").defaultPrevented).toBe(true);
    expect(instance.getValue()).toBe("s");
    expect(tabStops()).toEqual(["s"]);

    press(option("s"), " ");
    expect(instance.getValue()).toBe("s");
    expect(changes).toEqual(["s"]);
  });

  test("clicking an option checks and focuses it", () => {
    setup({ value: "s" });

    option("xl").click();
    expect(instance.getValue()).toBe("xl");
    expect(document.activeElement).toBe(option("xl"));
    expect(tabStops()).toEqual(["xl"]);

    option("xl").click();
    expect(changes).toEqual(["xl"]);
  });

  test("clicking a disabled option does nothing", () => {
    setup({ value: "s" });

    option("l").click();
    expect(instance.getValue()).toBe("s");
    expect(option("l").getAttribute("aria-checked")).toBe("false");
    expect(changes).toEqual([]);
  });

  test("other keys are left alone", () => {
    setup({ value: "s" });

    expect(press(option("s"), "Tab").defaultPrevented).toBe(false);
    expect(press(option("s"), "Enter").defaultPrevented).toBe(false);
    expect(press(option("s"), "a").defaultPrevented).toBe(false);
    expect(instance.getValue()).toBe("s");
    expect(changes).toEqual([]);
  });

  test("keys pressed on elements that are not options are ignored", () => {
    setup({ value: "s" });

    expect(press(group, "ArrowDown").defaultPrevented).toBe(false);
    expect(instance.getValue()).toBe("s");
  });

  test("setValue checks an option without moving focus", () => {
    setup({ value: "s" });
    document.getElementById("outside").focus();

    instance.setValue("m");
    expect(instance.getValue()).toBe("m");
    expect(checked()).toEqual(["m"]);
    expect(tabStops()).toEqual(["m"]);
    expect(document.activeElement).toBe(document.getElementById("outside"));

    instance.setValue("m");
    expect(changes).toEqual(["m"]);
  });

  test("setValue ignores unknown and disabled values", () => {
    setup({ value: "s" });

    instance.setValue("xxl");
    instance.setValue("l");
    expect(instance.getValue()).toBe("s");
    expect(changes).toEqual([]);
  });

  test("works without onChange", () => {
    instance = createRadioGroup(group, { value: "s" });

    expect(() => press(option("s"), "ArrowDown")).not.toThrow();
    expect(instance.getValue()).toBe("m");
  });

  test("destroy stops keyboard and click handling", () => {
    setup({ value: "s" });
    instance.destroy();

    const event = press(option("s"), "ArrowDown");
    option("xl").click();
    expect(event.defaultPrevented).toBe(false);
    expect(instance.getValue()).toBe("s");
    expect(changes).toEqual([]);
  });
});
```


