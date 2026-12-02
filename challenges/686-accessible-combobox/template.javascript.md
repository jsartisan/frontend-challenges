```js index.js 
/**
 * Turns a text input and an empty list into an accessible combobox.
 * @param {HTMLInputElement} input
 * @param {HTMLElement} listbox
 * @param {{ options: string[], onSelect?: (value: string) => void }} config
 * @returns {{ destroy: () => void }}
 */
export function createCombobox(input, listbox, { options, onSelect } = {}) {
  // TODO: Implement me
}
```

```js index.test.js 
import { createCombobox } from "./index";

describe("createCombobox", () => {
  const FRUITS = ["Apple", "Apricot", "Banana", "Blackberry", "Cherry", "Pineapple"];
  let input;
  let listbox;
  let selected;
  let instance;

  const setup = (extra = {}) => {
    instance = createCombobox(input, listbox, {
      options: FRUITS,
      onSelect: (value) => selected.push(value),
      ...extra,
    });
    return instance;
  };
  const type = (text) => {
    input.value = text;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  const press = (key) => {
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
    input.dispatchEvent(event);
    return event;
  };
  const optionEls = () => Array.from(listbox.querySelectorAll('[role="option"]'));
  const labels = () => optionEls().map((el) => el.textContent);
  const activeId = () => input.getAttribute("aria-activedescendant");
  const isOpen = () => !listbox.hidden && input.getAttribute("aria-expanded") === "true";

  beforeEach(() => {
    selected = [];
    document.body.innerHTML = `
      <label for="fruit">Fruit</label>
      <input id="fruit" />
      <ul></ul>
    `;
    input = document.getElementById("fruit");
    listbox = document.querySelector("ul");
    input.focus();
  });

  afterEach(() => {
    if (instance) instance.destroy();
    instance = undefined;
    document.body.innerHTML = "";
  });

  test("sets up roles and relationships, and starts closed", () => {
    setup();

    expect(input.getAttribute("role")).toBe("combobox");
    expect(input.getAttribute("aria-autocomplete")).toBe("list");
    expect(input.getAttribute("autocomplete")).toBe("off");
    expect(input.getAttribute("aria-expanded")).toBe("false");
    expect(listbox.getAttribute("role")).toBe("listbox");
    expect(listbox.id).toBe("fruit-listbox");
    expect(input.getAttribute("aria-controls")).toBe("fruit-listbox");
    expect(listbox.hidden).toBe(true);
    expect(optionEls()).toHaveLength(0);
  });

  test("keeps an existing listbox id", () => {
    listbox.id = "suggestions";
    setup();

    expect(listbox.id).toBe("suggestions");
    expect(input.getAttribute("aria-controls")).toBe("suggestions");
  });

  test("typing shows options that contain the text, ignoring case", () => {
    setup();
    type("ap");

    expect(isOpen()).toBe(true);
    expect(labels()).toEqual(["Apple", "Apricot", "Pineapple"]);
    optionEls().forEach((el, i) => {
      expect(el.id).toBe(`fruit-listbox-option-${i}`);
      expect(el.getAttribute("aria-selected")).toBe("false");
    });
    expect(activeId()).toBeNull();
  });

  test("ignores surrounding spaces when filtering", () => {
    setup();
    type("  berry ");

    expect(labels()).toEqual(["Blackberry"]);
  });

  test("closes when nothing matches or the text is cleared", () => {
    setup();
    type("ch");
    expect(labels()).toEqual(["Cherry"]);

    type("xyz");
    expect(isOpen()).toBe(false);
    expect(listbox.hidden).toBe(true);
    expect(optionEls()).toHaveLength(0);

    type("ch");
    type("   ");
    expect(isOpen()).toBe(false);
    expect(optionEls()).toHaveLength(0);
  });

  test("ArrowDown moves through options and wraps to the first", () => {
    setup();
    type("ap");

    const event = press("ArrowDown");
    expect(event.defaultPrevented).toBe(true);
    expect(activeId()).toBe("fruit-listbox-option-0");
    expect(optionEls()[0].getAttribute("aria-selected")).toBe("true");

    press("ArrowDown");
    press("ArrowDown");
    expect(activeId()).toBe("fruit-listbox-option-2");
    expect(optionEls().map((el) => el.getAttribute("aria-selected"))).toEqual([
      "false",
      "false",
      "true",
    ]);

    press("ArrowDown");
    expect(activeId()).toBe("fruit-listbox-option-0");
    expect(document.activeElement).toBe(input);
  });

  test("ArrowUp moves backwards and wraps to the last", () => {
    setup();
    type("ap");

    expect(press("ArrowUp").defaultPrevented).toBe(true);
    expect(activeId()).toBe("fruit-listbox-option-2");

    press("ArrowUp");
    expect(activeId()).toBe("fruit-listbox-option-1");

    press("ArrowUp");
    press("ArrowUp");
    expect(activeId()).toBe("fruit-listbox-option-2");
  });

  test("arrow keys open a closed list", () => {
    setup();

    press("ArrowDown");
    expect(isOpen()).toBe(true);
    expect(labels()).toEqual(FRUITS);
    expect(activeId()).toBe("fruit-listbox-option-0");

    press("Escape");
    type("b");
    press("Escape");
    press("ArrowUp");
    expect(labels()).toEqual(["Banana", "Blackberry"]);
    expect(activeId()).toBe("fruit-listbox-option-1");
  });

  test("arrow keys do nothing when no option matches", () => {
    setup();
    type("xyz");

    press("ArrowDown");
    expect(isOpen()).toBe(false);
    expect(activeId()).toBeNull();
  });

  test("typing again resets the active option", () => {
    setup();
    type("a");
    press("ArrowDown");
    press("ArrowDown");

    type("ap");
    expect(labels()).toEqual(["Apple", "Apricot", "Pineapple"]);
    expect(activeId()).toBeNull();
    expect(optionEls().every((el) => el.getAttribute("aria-selected") === "false")).toBe(true);
  });

  test("Enter picks the active option", () => {
    setup();
    type("ap");
    press("ArrowDown");
    press("ArrowDown");

    const event = press("Enter");
    expect(event.defaultPrevented).toBe(true);
    expect(input.value).toBe("Apricot");
    expect(selected).toEqual(["Apricot"]);
    expect(isOpen()).toBe(false);
    expect(optionEls()).toHaveLength(0);
    expect(activeId()).toBeNull();
  });

  test("Enter without an active option is left alone", () => {
    setup();
    type("ap");

    const event = press("Enter");
    expect(event.defaultPrevented).toBe(false);
    expect(input.value).toBe("ap");
    expect(selected).toEqual([]);
    expect(isOpen()).toBe(true);
  });

  test("clicking an option picks it", () => {
    setup();
    type("pp");

    optionEls()[1].click();
    expect(input.value).toBe("Pineapple");
    expect(selected).toEqual(["Pineapple"]);
    expect(isOpen()).toBe(false);
  });

  test("Escape closes the list first, then clears the text", () => {
    setup();
    type("ch");
    press("ArrowDown");

    const first = press("Escape");
    expect(first.defaultPrevented).toBe(true);
    expect(isOpen()).toBe(false);
    expect(input.value).toBe("ch");
    expect(activeId()).toBeNull();
    expect(selected).toEqual([]);

    const second = press("Escape");
    expect(second.defaultPrevented).toBe(true);
    expect(input.value).toBe("");

    const third = press("Escape");
    expect(third.defaultPrevented).toBe(false);
  });

  test("other keys are not prevented", () => {
    setup();
    type("ap");

    expect(press("a").defaultPrevented).toBe(false);
    expect(press("Tab").defaultPrevented).toBe(false);
  });

  test("works without onSelect", () => {
    instance = createCombobox(input, listbox, { options: FRUITS });
    type("ban");
    press("ArrowDown");
    press("Enter");

    expect(input.value).toBe("Banana");
  });

  test("destroy closes the list and removes listeners", () => {
    setup();
    type("ap");
    instance.destroy();

    expect(isOpen()).toBe(false);
    expect(optionEls()).toHaveLength(0);

    type("ch");
    press("ArrowDown");
    expect(isOpen()).toBe(false);
    expect(optionEls()).toHaveLength(0);
  });
});
```


