```ts index.ts 
export function squashObject(obj: object, separator?: string): Record<string, unknown> {}
```

```ts index.test.ts 
import { squashObject } from "./index";

describe("squashObject", () => {
  test("leaves a flat object as it is", () => {
    expect(squashObject({ a: 1, b: "two", c: true })).toEqual({ a: 1, b: "two", c: true });
  });

  test("joins nested keys with a dot", () => {
    expect(squashObject({ user: { name: "Ada", address: { city: "London" } } })).toEqual({
      "user.name": "Ada",
      "user.address.city": "London",
    });
  });

  test("uses array indexes as key parts", () => {
    expect(squashObject({ tags: ["a", "b"], points: [{ x: 1 }, { x: 2 }] })).toEqual({
      "tags.0": "a",
      "tags.1": "b",
      "points.0.x": 1,
      "points.1.x": 2,
    });
  });

  test("keeps null, undefined and falsy values", () => {
    const result = squashObject({ a: { b: null, c: undefined, d: 0, e: "", f: false } });

    expect(result).toEqual({ "a.b": null, "a.c": undefined, "a.d": 0, "a.e": "", "a.f": false });
    expect(Object.keys(result)).toEqual(["a.b", "a.c", "a.d", "a.e", "a.f"]);
  });

  test("keeps empty objects and arrays as values", () => {
    expect(squashObject({ a: {}, b: [], c: { d: {} } })).toEqual({ a: {}, b: [], "c.d": {} });
  });

  test("keeps non-plain objects as values without walking into them", () => {
    const date = new Date(2024, 0, 1);
    const map = new Map([["k", 1]]);
    const fn = () => 1;

    const result = squashObject({ meta: { created: date, cache: map, run: fn } });

    expect(Object.keys(result)).toEqual(["meta.created", "meta.cache", "meta.run"]);
    expect(result["meta.created"]).toBe(date);
    expect(result["meta.cache"]).toBe(map);
    expect(result["meta.run"]).toBe(fn);
  });

  test("walks objects with a null prototype", () => {
    const inner = Object.assign(Object.create(null), { b: 1 });

    expect(squashObject({ a: inner })).toEqual({ "a.b": 1 });
  });

  test("keeps keys in the order they appear", () => {
    const result = squashObject({ z: 1, a: { y: 2, b: 3 }, c: 4 });

    expect(Object.keys(result)).toEqual(["z", "a.y", "a.b", "c"]);
  });

  test("accepts a custom separator", () => {
    expect(squashObject({ a: { b: [{ c: 1 }] } }, "/")).toEqual({ "a/b/0/c": 1 });
    expect(squashObject({ a: { b: 1 } }, "__")).toEqual({ a__b: 1 });
  });

  test("does not change the input", () => {
    const input = { a: { b: [1, { c: 2 }] } };

    squashObject(input);

    expect(input).toEqual({ a: { b: [1, { c: 2 }] } });
  });

  test("returns an empty object for an empty input", () => {
    expect(squashObject({})).toEqual({});
  });

  test("handles deep nesting", () => {
    let deep: Record<string, unknown> = { value: "end" };
    const parts: string[] = [];
    for (let i = 0; i < 50; i++) {
      deep = { [`k${i}`]: deep };
      parts.unshift(`k${i}`);
    }

    expect(squashObject(deep)).toEqual({ [[...parts, "value"].join(".")]: "end" });
  });
});
```


