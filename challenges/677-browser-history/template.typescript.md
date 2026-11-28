```ts index.ts 
export class BrowserHistory {
  constructor(initialUrl: string = "about:blank") {}

  get current(): string {}

  get length(): number {}

  get canGoBack(): boolean {}

  get canGoForward(): boolean {}

  visit(url: string): void {}

  replace(url: string): void {}

  back(steps: number = 1): string {}

  forward(steps: number = 1): string {}

  go(delta: number): string {}
}
```

```ts index.test.ts 
import { BrowserHistory } from "./index";

describe("BrowserHistory", () => {
  test("starts on about:blank when no url is given", () => {
    const history = new BrowserHistory();

    expect(history.current).toBe("about:blank");
    expect(history.length).toBe(1);
  });

  test("starts on the given url", () => {
    const history = new BrowserHistory("https://a.dev");

    expect(history.current).toBe("https://a.dev");
    expect(history.length).toBe(1);
  });

  test("visit adds a new entry and moves to it", () => {
    const history = new BrowserHistory("a");
    history.visit("b");
    history.visit("c");

    expect(history.current).toBe("c");
    expect(history.length).toBe(3);
  });

  test("back and forward move one step by default", () => {
    const history = new BrowserHistory("a");
    history.visit("b");
    history.visit("c");

    expect(history.back()).toBe("b");
    expect(history.back()).toBe("a");
    expect(history.forward()).toBe("b");
    expect(history.current).toBe("b");
  });

  test("back and forward accept a number of steps", () => {
    const history = new BrowserHistory("a");
    ["b", "c", "d", "e"].forEach((url) => history.visit(url));

    expect(history.back(3)).toBe("b");
    expect(history.forward(2)).toBe("d");
  });

  test("moving past either end stops at the first or last entry", () => {
    const history = new BrowserHistory("a");
    history.visit("b");
    history.visit("c");

    expect(history.back(10)).toBe("a");
    expect(history.back()).toBe("a");
    expect(history.forward(10)).toBe("c");
    expect(history.forward()).toBe("c");
  });

  test("visiting after going back drops the forward entries", () => {
    const history = new BrowserHistory("a");
    history.visit("b");
    history.visit("c");
    history.back(2);
    history.visit("x");

    expect(history.current).toBe("x");
    expect(history.length).toBe(2);
    expect(history.forward()).toBe("x");
    expect(history.back()).toBe("a");
  });

  test("go moves by a signed delta and clamps like back/forward", () => {
    const history = new BrowserHistory("a");
    ["b", "c", "d"].forEach((url) => history.visit(url));

    expect(history.go(-2)).toBe("b");
    expect(history.go(1)).toBe("c");
    expect(history.go(0)).toBe("c");
    expect(history.go(-100)).toBe("a");
    expect(history.go(100)).toBe("d");
  });

  test("replace swaps the current entry without adding one", () => {
    const history = new BrowserHistory("a");
    history.visit("b");
    history.visit("c");
    history.back();
    history.replace("B");

    expect(history.current).toBe("B");
    expect(history.length).toBe(3);
    expect(history.forward()).toBe("c");
    expect(history.back(2)).toBe("a");
    expect(history.forward()).toBe("B");
  });

  test("canGoBack and canGoForward report whether a move is possible", () => {
    const history = new BrowserHistory("a");

    expect(history.canGoBack).toBe(false);
    expect(history.canGoForward).toBe(false);

    history.visit("b");
    expect(history.canGoBack).toBe(true);
    expect(history.canGoForward).toBe(false);

    history.back();
    expect(history.canGoBack).toBe(false);
    expect(history.canGoForward).toBe(true);
  });

  test("visiting the current url again still adds an entry", () => {
    const history = new BrowserHistory("a");
    history.visit("a");

    expect(history.length).toBe(2);
    expect(history.back()).toBe("a");
    expect(history.canGoBack).toBe(false);
  });

  test("separate instances do not share entries", () => {
    const one = new BrowserHistory("a");
    const two = new BrowserHistory("z");
    one.visit("b");

    expect(two.current).toBe("z");
    expect(two.length).toBe(1);
  });
});
```


