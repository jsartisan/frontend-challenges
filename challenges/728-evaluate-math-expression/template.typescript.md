```ts index.ts 
export function evaluate(expression: string): number {}
```

```ts index.test.ts 
import { evaluate } from "./index";

describe("evaluate", () => {
  test("reads a single number", () => {
    expect(evaluate("42")).toBe(42);
    expect(evaluate("3.5")).toBe(3.5);
    expect(evaluate(".25")).toBe(0.25);
    expect(evaluate("007")).toBe(7);
  });

  test("adds and subtracts from left to right", () => {
    expect(evaluate("1+2")).toBe(3);
    expect(evaluate("10-4-3")).toBe(3);
    expect(evaluate("10-4+3")).toBe(9);
  });

  test("multiplies and divides from left to right", () => {
    expect(evaluate("2*3*4")).toBe(24);
    expect(evaluate("100/10/5")).toBe(2);
    expect(evaluate("8/4*2")).toBe(4);
    expect(evaluate("7/2")).toBe(3.5);
  });

  test("* and / bind tighter than + and -", () => {
    expect(evaluate("2+3*4")).toBe(14);
    expect(evaluate("20-6/2")).toBe(17);
    expect(evaluate("1+2*3-4/2")).toBe(5);
  });

  test("ignores spaces, tabs and newlines between tokens", () => {
    expect(evaluate("  12 +\t3 * 2\n")).toBe(18);
  });

  test("parentheses group first", () => {
    expect(evaluate("(2+3)*4")).toBe(20);
    expect(evaluate("2*(3+(4-1))*2")).toBe(24);
    expect(evaluate("((((5))))")).toBe(5);
    expect(evaluate("100/(2*(3+2))")).toBe(10);
  });

  test("supports unary minus and plus", () => {
    expect(evaluate("-3")).toBe(-3);
    expect(evaluate("+3")).toBe(3);
    expect(evaluate("2*-3")).toBe(-6);
    expect(evaluate("-(2+3)*2")).toBe(-10);
    expect(evaluate("4--2")).toBe(6);
    expect(evaluate("--5")).toBe(5);
    expect(evaluate("-2*-2")).toBe(4);
  });

  test("unary minus applies before multiplication", () => {
    expect(evaluate("-6/2")).toBe(-3);
    expect(evaluate("1 - -1 * 3")).toBe(4);
  });

  test("follows JavaScript number rules for results", () => {
    expect(evaluate("0.1+0.2")).toBe(0.1 + 0.2);
    expect(evaluate("1/0")).toBe(Infinity);
    expect(evaluate("-1/0")).toBe(-Infinity);
    expect(Number.isNaN(evaluate("0/0"))).toBe(true);
  });

  test("handles long expressions", () => {
    const expr = Array.from({ length: 1000 }, () => "1").join("+");
    expect(evaluate(expr)).toBe(1000);
  });

  test("throws a SyntaxError for an empty expression", () => {
    expect(() => evaluate("")).toThrow(SyntaxError);
    expect(() => evaluate("   ")).toThrow(SyntaxError);
    expect(() => evaluate("()")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for unbalanced parentheses", () => {
    expect(() => evaluate("(1+2")).toThrow(SyntaxError);
    expect(() => evaluate("1+2)")).toThrow(SyntaxError);
    expect(() => evaluate(")(")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for a missing operand", () => {
    expect(() => evaluate("2+")).toThrow(SyntaxError);
    expect(() => evaluate("*2")).toThrow(SyntaxError);
    expect(() => evaluate("2*/3")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for two values in a row", () => {
    expect(() => evaluate("2 3")).toThrow(SyntaxError);
    expect(() => evaluate("(1)(2)")).toThrow(SyntaxError);
    expect(() => evaluate("2(3)")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for bad numbers and unknown characters", () => {
    expect(() => evaluate("1..2")).toThrow(SyntaxError);
    expect(() => evaluate("1.2.3")).toThrow(SyntaxError);
    expect(() => evaluate(".")).toThrow(SyntaxError);
    expect(() => evaluate("2^3")).toThrow(SyntaxError);
    expect(() => evaluate("abc")).toThrow(SyntaxError);
    expect(() => evaluate("2 ** 3")).toThrow(SyntaxError);
  });

  test("does not run JavaScript", () => {
    const g = globalThis as any;
    delete g.__pwned;
    expect(() => evaluate("globalThis.__pwned = 1")).toThrow(SyntaxError);
    expect(() => evaluate("(1, 2)")).toThrow(SyntaxError);
    expect(g.__pwned).toBeUndefined();
  });
});
```


