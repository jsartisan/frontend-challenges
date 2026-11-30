```ts index.ts 
export function deepMerge<T extends object, S extends object>(target: T, source: S): T & S {}
```

```ts index.test.ts 
import { deepMerge } from "./index";

describe("deepMerge", () => {
  test("combines keys from both objects", () => {
    expect(deepMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 });
  });

  test("lets the source win for plain values", () => {
    expect(deepMerge({ a: 1, b: "x" }, { a: 2, b: "y" })).toEqual({ a: 2, b: "y" });
  });

  test("merges nested plain objects instead of replacing them", () => {
    const defaults = { theme: { color: "blue", font: { size: 14, family: "sans" } } };
    const user = { theme: { font: { size: 16 } } };

    expect(deepMerge(defaults, user)).toEqual({
      theme: { color: "blue", font: { size: 16, family: "sans" } },
    });
  });

  test("joins arrays, target items first", () => {
    expect(deepMerge({ tags: ["a", "b"] }, { tags: ["c"] })).toEqual({
      tags: ["a", "b", "c"],
    });
  });

  test("keeps the target value when the source value is undefined", () => {
    expect(deepMerge({ a: 1, b: { c: 2 } }, { a: undefined, b: undefined })).toEqual({
      a: 1,
      b: { c: 2 },
    });
  });

  test("lets null in the source overwrite", () => {
    expect(deepMerge({ a: { b: 1 } }, { a: null })).toEqual({ a: null });
  });

  test("lets the source win when the types do not match", () => {
    expect(deepMerge({ a: [1, 2] }, { a: { x: 1 } })).toEqual({ a: { x: 1 } });
    expect(deepMerge({ a: { x: 1 } }, { a: [1, 2] })).toEqual({ a: [1, 2] });
    expect(deepMerge({ a: { x: 1 } }, { a: 5 })).toEqual({ a: 5 });
    expect(deepMerge({ a: 5 }, { a: { x: 1 } })).toEqual({ a: { x: 1 } });
  });

  test("does not change either input", () => {
    const target = { a: { b: 1 }, list: [1] };
    const source = { a: { c: 2 }, list: [2] };

    deepMerge(target, source);

    expect(target).toEqual({ a: { b: 1 }, list: [1] });
    expect(source).toEqual({ a: { c: 2 }, list: [2] });
  });

  test("returns fresh nested objects and arrays", () => {
    const target = { a: { b: 1 }, list: [{ id: 1 }] };
    const source = { c: { d: 2 } };

    const result = deepMerge(target, source);
    result.a.b = 100;
    result.c.d = 200;
    result.list[0].id = 300;

    expect(target).toEqual({ a: { b: 1 }, list: [{ id: 1 }] });
    expect(source).toEqual({ c: { d: 2 } });
  });

  test("copies non-plain objects as they are", () => {
    const date = new Date(2020, 0, 1);
    const map = new Map([["k", 1]]);
    class Point {
      constructor(public x: number) {}
    }
    const point = new Point(1);

    const result = deepMerge({ when: new Date(1999, 0, 1), m: { k: 2 } } as any, {
      when: date,
      m: map,
      point,
    });

    expect(result.when).toBe(date);
    expect(result.m).toBe(map);
    expect(result.point).toBe(point);
  });

  test("treats objects with a null prototype as plain", () => {
    const target = Object.assign(Object.create(null), { a: { b: 1 } });
    const source = Object.assign(Object.create(null), { a: { c: 2 } });

    expect({ ...deepMerge(target, source) }).toEqual({ a: { b: 1, c: 2 } });
  });

  test("ignores __proto__ keys from the source", () => {
    const source = JSON.parse('{"__proto__": {"polluted": true}, "safe": 1}');

    const result = deepMerge({}, source);

    expect(result).toEqual({ safe: 1 });
    expect(({} as any).polluted).toBeUndefined();
    expect((result as any).polluted).toBeUndefined();
  });

  test("works with empty objects", () => {
    expect(deepMerge({}, {})).toEqual({});
    expect(deepMerge({ a: 1 }, {})).toEqual({ a: 1 });
    expect(deepMerge({}, { a: { b: 1 } })).toEqual({ a: { b: 1 } });
  });
});
```


