```ts index.ts 
export type DelegateHandler = (this: Element, event: Event, matched: Element) => void;

export function delegate(
  root: Element | Document,
  eventType: string,
  selector: string,
  handler: DelegateHandler,
  options: { capture?: boolean } = {},
): () => void {
  // TODO: Implement me
}
```

```ts index.test.ts 
import { delegate } from "./index";

function setup(html: string): HTMLElement {
  document.body.innerHTML = `<div id="root">${html}</div>`;
  return document.getElementById("root")!;
}

function click(target: EventTarget) {
  target.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
}

describe("delegate", () => {
  test("calls the handler when a matching descendant is clicked", () => {
    const root = setup(`<button id="save" class="action">Save</button>`);
    const handler = jest.fn();

    delegate(root, "click", ".action", handler);
    click(document.getElementById("save")!);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  test("passes the event and the matched element, and binds this to the matched element", () => {
    const root = setup(`<button id="save" class="action">Save</button>`);
    const save = document.getElementById("save")!;
    let self: unknown;
    let args: unknown[] = [];

    delegate(root, "click", ".action", function (this: Element, ...rest) {
      self = this;
      args = rest;
    });
    click(save);

    expect(self).toBe(save);
    expect(args[0]).toBeInstanceOf(MouseEvent);
    expect(args[1]).toBe(save);
  });

  test("finds the matching ancestor when the click lands on a child element", () => {
    const root = setup(`
      <li class="item" id="one"><span><b id="deep">One</b></span></li>
    `);
    const handler = jest.fn();

    delegate(root, "click", ".item", handler);
    click(document.getElementById("deep")!);

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1]).toBe(document.getElementById("one"));
  });

  test("does nothing when no element on the path matches", () => {
    const root = setup(`<p id="text">Hello</p><button class="action">Go</button>`);
    const handler = jest.fn();

    delegate(root, "click", ".action", handler);
    click(document.getElementById("text")!);
    click(root);

    expect(handler).not.toHaveBeenCalled();
  });

  test("uses a single listener on the root", () => {
    const root = setup(`
      <button class="action">1</button>
      <button class="action">2</button>
      <button class="action">3</button>
    `);
    const spy = jest.spyOn(root, "addEventListener");
    const handler = jest.fn();

    delegate(root, "click", ".action", handler);
    root.querySelectorAll(".action").forEach((button) => click(button));

    expect(spy).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledTimes(3);
  });

  test("works for elements added after delegate was called", () => {
    const root = setup(`<ul id="list"></ul>`);
    const handler = jest.fn();

    delegate(root, "click", "li", handler);

    const li = document.createElement("li");
    li.textContent = "New";
    document.getElementById("list")!.appendChild(li);
    click(li);

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1]).toBe(li);
  });

  test("calls the handler once per matching element, innermost first", () => {
    const root = setup(`
      <div class="box" id="outer">
        <div class="box" id="inner">
          <button id="btn">Go</button>
        </div>
      </div>
    `);
    const seen: string[] = [];

    delegate(root, "click", ".box", (_event, matched) => seen.push(matched.id));
    click(document.getElementById("btn")!);

    expect(seen).toEqual(["inner", "outer"]);
  });

  test("stopPropagation in a handler skips the outer matches", () => {
    const root = setup(`
      <div class="box" id="outer">
        <div class="box" id="inner"><button id="btn">Go</button></div>
      </div>
    `);
    const seen: string[] = [];

    delegate(root, "click", ".box", (event, matched) => {
      seen.push(matched.id);
      event.stopPropagation();
    });
    click(document.getElementById("btn")!);

    expect(seen).toEqual(["inner"]);
  });

  test("ignores the root itself and anything above it, even if they match", () => {
    document.body.innerHTML = `
      <section class="zone" id="outside">
        <div class="zone" id="root"><span id="target">Hi</span></div>
      </section>
    `;
    const root = document.getElementById("root")!;
    const handler = jest.fn();

    delegate(root, "click", ".zone", handler);
    click(document.getElementById("target")!);

    expect(handler).not.toHaveBeenCalled();
  });

  test("ignores events from elements outside the root", () => {
    document.body.innerHTML = `
      <div id="root"><button class="action">In</button></div>
      <button class="action" id="out">Out</button>
    `;
    const handler = jest.fn();

    delegate(document.getElementById("root")!, "click", ".action", handler);
    click(document.getElementById("out")!);

    expect(handler).not.toHaveBeenCalled();
  });

  test("handles events whose target is a text node", () => {
    const root = setup(`<a class="link" id="link">Read more</a>`);
    const link = document.getElementById("link")!;
    const handler = jest.fn();

    delegate(root, "click", ".link", handler);
    link.firstChild!.dispatchEvent(new Event("click", { bubbles: true }));

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1]).toBe(link);
  });

  test("supports any selector and any event type", () => {
    const root = setup(`
      <form>
        <input id="name" name="name" data-track="true" />
        <input id="age" name="age" />
      </form>
    `);
    const handler = jest.fn();

    delegate(root, "input", "input[data-track]", handler);
    document.getElementById("name")!.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("age")!.dispatchEvent(new Event("input", { bubbles: true }));

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1].id).toBe("name");
  });

  test("the returned function removes the listener", () => {
    const root = setup(`<button id="b" class="action">Go</button>`);
    const handler = jest.fn();

    const off = delegate(root, "click", ".action", handler);
    click(document.getElementById("b")!);
    off();
    off();
    click(document.getElementById("b")!);

    expect(handler).toHaveBeenCalledTimes(1);
  });

  test("capture: true lets non-bubbling events like focus be delegated", () => {
    const root = setup(`<input id="field" class="field" />`);
    const field = document.getElementById("field")!;
    const bubbling = jest.fn();
    const captured = jest.fn();

    delegate(root, "focus", ".field", bubbling);
    const off = delegate(root, "focus", ".field", captured, { capture: true });
    field.dispatchEvent(new FocusEvent("focus", { bubbles: false }));

    expect(bubbling).not.toHaveBeenCalled();
    expect(captured).toHaveBeenCalledTimes(1);
    expect(captured.mock.calls[0][1]).toBe(field);

    off();
    field.dispatchEvent(new FocusEvent("focus", { bubbles: false }));
    expect(captured).toHaveBeenCalledTimes(1);
  });

  test("can use the document as the root", () => {
    document.body.innerHTML = `<nav><a id="home" class="nav-link">Home</a></nav>`;
    const handler = jest.fn();

    const off = delegate(document, "click", ".nav-link", handler);
    click(document.getElementById("home")!);
    off();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler.mock.calls[0][1].id).toBe("home");
  });
});
```


