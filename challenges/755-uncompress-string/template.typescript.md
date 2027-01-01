```ts index.ts 
export function uncompress(input: string): string {}
```

```ts index.test.ts 
import { uncompress } from "./index";

describe("uncompress", () => {
  test("returns plain text unchanged", () => {
    expect(uncompress("hello")).toBe("hello");
    expect(uncompress("")).toBe("");
  });

  test("repeats a group", () => {
    expect(uncompress("3(ab)")).toBe("ababab");
    expect(uncompress("1(xyz)")).toBe("xyz");
  });

  test("keeps text around groups", () => {
    expect(uncompress("a2(bc)d")).toBe("abcbcd");
    expect(uncompress("2(a)2(b)")).toBe("aabb");
  });

  test("supports counts with more than one digit", () => {
    expect(uncompress("12(a)")).toBe("a".repeat(12));
    expect(uncompress("100(ab)")).toBe("ab".repeat(100));
  });

  test("a count of 0 produces nothing", () => {
    expect(uncompress("x0(abc)y")).toBe("xy");
    expect(uncompress("0(2(a))")).toBe("");
  });

  test("expands nested groups from the inside out", () => {
    expect(uncompress("2(a3(b))")).toBe("abbbabbb");
    expect(uncompress("2(x2(y2(z)))")).toBe("xyzzyzzxyzzyzz");
  });

  test("an empty group produces nothing", () => {
    expect(uncompress("a5()b")).toBe("ab");
  });

  test("keeps any other character, including spaces and symbols", () => {
    expect(uncompress("2(hi! )")).toBe("hi! hi! ");
    expect(uncompress("3(-)>")).toBe("--->");
  });

  test("throws a SyntaxError for a count that is not followed by (", () => {
    expect(() => uncompress("3ab")).toThrow(SyntaxError);
    expect(() => uncompress("ab3")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for a ( without a count", () => {
    expect(() => uncompress("(ab)")).toThrow(SyntaxError);
    expect(() => uncompress("2(a(b))")).toThrow(SyntaxError);
  });

  test("throws a SyntaxError for unbalanced parentheses", () => {
    expect(() => uncompress("2(ab")).toThrow(SyntaxError);
    expect(() => uncompress("ab)")).toThrow(SyntaxError);
    expect(() => uncompress("2(a))")).toThrow(SyntaxError);
  });

  test("handles deep nesting without blowing the stack", () => {
    const depth = 5000;
    const input = "1(".repeat(depth) + "z" + ")".repeat(depth);
    expect(uncompress(input)).toBe("z");
  });
});
```


