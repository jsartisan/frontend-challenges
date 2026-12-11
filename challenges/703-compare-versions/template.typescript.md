```ts index.ts 
export function compareVersions(a: string, b: string): -1 | 0 | 1 {}
```

```ts index.test.ts 
import { compareVersions } from "./index";

describe("compareVersions", () => {
  test("returns 0 for the same version", () => {
    expect(compareVersions("1.2.3", "1.2.3")).toBe(0);
    expect(compareVersions("0.0.0", "0.0.0")).toBe(0);
  });

  test("compares the first segment that differs", () => {
    expect(compareVersions("2.0.0", "1.9.9")).toBe(1);
    expect(compareVersions("1.2.0", "1.3.0")).toBe(-1);
    expect(compareVersions("1.2.4", "1.2.3")).toBe(1);
  });

  test("compares segments as numbers, not strings", () => {
    expect(compareVersions("1.10.0", "1.9.0")).toBe(1);
    expect(compareVersions("1.2.30", "1.2.4")).toBe(1);
    expect(compareVersions("1.01", "1.1")).toBe(0);
  });

  test("treats missing segments as 0", () => {
    expect(compareVersions("1.2", "1.2.0")).toBe(0);
    expect(compareVersions("1", "1.0.0.0")).toBe(0);
    expect(compareVersions("1.2", "1.2.1")).toBe(-1);
    expect(compareVersions("1.2.0.1", "1.2")).toBe(1);
  });

  test("ignores a leading v and surrounding spaces", () => {
    expect(compareVersions("v1.2.3", "1.2.3")).toBe(0);
    expect(compareVersions(" v2.0.0 ", "v1.0.0")).toBe(1);
  });

  test("a pre-release comes before its release", () => {
    expect(compareVersions("1.0.0-alpha", "1.0.0")).toBe(-1);
    expect(compareVersions("1.0.0", "1.0.0-rc.1")).toBe(1);
    expect(compareVersions("1.0.1-alpha", "1.0.0")).toBe(1);
  });

  test("compares pre-release identifiers one by one", () => {
    expect(compareVersions("1.0.0-alpha", "1.0.0-beta")).toBe(-1);
    expect(compareVersions("1.0.0-beta.2", "1.0.0-beta.11")).toBe(-1);
    expect(compareVersions("1.0.0-rc.1", "1.0.0-rc.1")).toBe(0);
    expect(compareVersions("1.0.0-beta", "1.0.0-alpha.9")).toBe(1);
  });

  test("numeric identifiers rank below alphanumeric ones", () => {
    expect(compareVersions("1.0.0-1", "1.0.0-alpha")).toBe(-1);
    expect(compareVersions("1.0.0-alpha.beta", "1.0.0-alpha.1")).toBe(1);
  });

  test("a shorter set of identifiers ranks first when the rest is equal", () => {
    expect(compareVersions("1.0.0-alpha", "1.0.0-alpha.1")).toBe(-1);
    expect(compareVersions("1.0.0-alpha.1.0", "1.0.0-alpha.1")).toBe(1);
  });

  test("ignores build metadata", () => {
    expect(compareVersions("1.0.0+build.5", "1.0.0+build.9")).toBe(0);
    expect(compareVersions("1.0.0-rc.1+sha.abc", "1.0.0-rc.1")).toBe(0);
    expect(compareVersions("1.0.0+20261210", "1.0.0-rc.1")).toBe(1);
  });

  test("works as a sort comparator", () => {
    const versions = ["1.0.0", "1.0.0-rc.1", "0.9.12", "1.0.0-alpha", "1.10.0", "1.2.0", "1.0.0-alpha.1"];
    expect([...versions].sort(compareVersions)).toEqual([
      "0.9.12",
      "1.0.0-alpha",
      "1.0.0-alpha.1",
      "1.0.0-rc.1",
      "1.0.0",
      "1.2.0",
      "1.10.0",
    ]);
  });

  test("throws a TypeError for input that is not a version", () => {
    expect(() => compareVersions("", "1.0.0")).toThrow(TypeError);
    expect(() => compareVersions("1..2", "1.0.0")).toThrow(TypeError);
    expect(() => compareVersions("1.0.0", "1.x")).toThrow(TypeError);
    expect(() => compareVersions("1.0.0-", "1.0.0")).toThrow(TypeError);
    expect(() => compareVersions("1.0.0-alpha..1", "1.0.0")).toThrow(TypeError);
  });
});
```


