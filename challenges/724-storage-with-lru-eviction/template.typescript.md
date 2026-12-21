```ts index.ts 
type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;

type Options = {
  prefix?: string;
  maxEntries?: number;
};

export function createLRUStorage(storage: StorageLike, options: Options = {}) {
  return {
    getItem(key: string): string | null {},
    setItem(key: string, value: string): string[] {},
    removeItem(key: string): void {},
    clear(): void {},
    keys(): string[] {},
  };
}
```

```ts index.test.ts 
import { createLRUStorage } from "./index";

// A tiny Storage that can only hold `quota` characters (keys + values),
// like a browser that ran out of localStorage space.
class TinyStorage {
  private data = new Map<string, string>();
  errorName = "QuotaExceededError";
  constructor(private quota = Infinity) {}
  get length() {
    return this.data.size;
  }
  key(index: number) {
    return Array.from(this.data.keys())[index] ?? null;
  }
  getItem(key: string) {
    return this.data.has(key) ? this.data.get(key)! : null;
  }
  setItem(key: string, value: string) {
    value = String(value);
    let used = 0;
    this.data.forEach((v, k) => {
      if (k !== key) used += k.length + v.length;
    });
    if (used + key.length + value.length > this.quota) {
      const err = new Error("The quota has been exceeded.");
      err.name = this.errorName;
      throw err;
    }
    this.data.set(key, value);
  }
  removeItem(key: string) {
    this.data.delete(key);
  }
}

describe("createLRUStorage", () => {
  test("reads and writes strings through the prefix", () => {
    const backing = new TinyStorage();
    const store = createLRUStorage(backing, { prefix: "app:" });

    expect(store.setItem("theme", "dark")).toEqual([]);
    expect(store.getItem("theme")).toBe("dark");
    expect(backing.getItem("app:theme")).toBe("dark");
    expect(store.getItem("missing")).toBeNull();
  });

  test("keys() lists keys from least to most recently used", () => {
    const store = createLRUStorage(new TinyStorage());

    store.setItem("a", "1");
    store.setItem("b", "2");
    store.setItem("c", "3");
    expect(store.keys()).toEqual(["a", "b", "c"]);

    store.getItem("a");
    expect(store.keys()).toEqual(["b", "c", "a"]);

    store.setItem("b", "22");
    expect(store.keys()).toEqual(["c", "a", "b"]);
  });

  test("a miss does not change the order", () => {
    const store = createLRUStorage(new TinyStorage());

    store.setItem("a", "1");
    store.setItem("b", "2");
    store.getItem("nope");

    expect(store.keys()).toEqual(["a", "b"]);
  });

  test("evicts the least recently used entries when the quota is hit", () => {
    // each entry "k1".."k4" + 8-char value = 10 chars; room for 3
    const backing = new TinyStorage(30);
    const store = createLRUStorage(backing);

    store.setItem("k1", "aaaaaaaa");
    store.setItem("k2", "bbbbbbbb");
    store.setItem("k3", "cccccccc");
    store.getItem("k1"); // k2 is now the oldest

    expect(store.setItem("k4", "dddddddd")).toEqual(["k2"]);
    expect(backing.getItem("k2")).toBeNull();
    expect(store.getItem("k4")).toBe("dddddddd");
    expect(store.keys()).toEqual(["k3", "k1", "k4"]);
  });

  test("keeps evicting until the new value fits", () => {
    const backing = new TinyStorage(30);
    const store = createLRUStorage(backing);

    store.setItem("k1", "aaaaaaaa");
    store.setItem("k2", "bbbbbbbb");
    store.setItem("k3", "cccccccc");

    expect(store.setItem("big", "x".repeat(17))).toEqual(["k1", "k2"]);
    expect(store.keys()).toEqual(["k3", "big"]);
    expect(backing.length).toBe(2);
  });

  test("rethrows the quota error when the value cannot fit even alone", () => {
    const backing = new TinyStorage(20);
    const store = createLRUStorage(backing);

    store.setItem("k1", "aaaaaaaa");
    store.setItem("k2", "bbbbbbbb");

    expect(() => store.setItem("huge", "x".repeat(50))).toThrow(
      expect.objectContaining({ name: "QuotaExceededError" }),
    );
    expect(store.keys()).toEqual([]);
    expect(backing.length).toBe(0);
  });

  test("never evicts the key that is being written", () => {
    const backing = new TinyStorage(20);
    const store = createLRUStorage(backing);

    store.setItem("k1", "aaaaaaaa");
    store.setItem("k2", "bbbbbbbb");

    // k1 is the oldest, but it is the key being replaced
    expect(store.setItem("k1", "a".repeat(18))).toEqual(["k2"]);
    expect(store.getItem("k1")).toBe("a".repeat(18));

    // too big even on its own: the old value stays, as with real Storage
    expect(() => store.setItem("k1", "a".repeat(40))).toThrow();
    expect(store.getItem("k1")).toBe("a".repeat(18));
    expect(store.keys()).toEqual(["k1"]);
  });

  test("recognises Firefox's quota error name and the legacy code 22", () => {
    const backing = new TinyStorage(10);
    backing.errorName = "NS_ERROR_DOM_QUOTA_REACHED";
    const store = createLRUStorage(backing);

    store.setItem("k1", "aaaaaaaa");
    expect(store.setItem("k2", "bbbbbbbb")).toEqual(["k1"]);

    const legacy = {
      length: 0,
      key: () => null,
      getItem: () => null,
      removeItem: () => {},
      setItem: () => {
        throw Object.assign(new Error("full"), { name: "Error", code: 22 });
      },
    };
    expect(() => createLRUStorage(legacy).setItem("x", "y")).toThrow(
      expect.objectContaining({ code: 22 }),
    );
  });

  test("rethrows other errors right away without evicting", () => {
    const backing = new TinyStorage();
    const store = createLRUStorage(backing);
    store.setItem("keep", "1");

    const original = backing.setItem.bind(backing);
    backing.setItem = (key: string, value: string) => {
      if (key === "bad") throw new TypeError("nope");
      original(key, value);
    };

    expect(() => store.setItem("bad", "2")).toThrow(TypeError);
    expect(backing.getItem("keep")).toBe("1");
    expect(store.keys()).toEqual(["keep"]);
  });

  test("never evicts keys outside its prefix", () => {
    const backing = new TinyStorage(36);
    backing.setItem("token", "secret"); // 11 chars, not ours
    const store = createLRUStorage(backing, { prefix: "c:" });

    store.setItem("a", "xxxxxxx"); // 10 chars
    store.setItem("b", "yyyyyyy"); // 10 chars

    expect(store.setItem("c", "zzzzzzz")).toEqual(["a"]);
    expect(backing.getItem("token")).toBe("secret");

    expect(() => store.setItem("d", "w".repeat(30))).toThrow();
    expect(backing.getItem("token")).toBe("secret");
  });

  test("maxEntries caps how many keys are kept", () => {
    const backing = new TinyStorage();
    const store = createLRUStorage(backing, { maxEntries: 2 });

    store.setItem("a", "1");
    store.setItem("b", "2");
    store.getItem("a");

    expect(store.setItem("c", "3")).toEqual(["b"]);
    expect(store.keys()).toEqual(["a", "c"]);
    expect(backing.getItem("b")).toBeNull();

    expect(store.setItem("a", "11")).toEqual([]);
    expect(store.keys()).toEqual(["c", "a"]);
  });

  test("adopts existing prefixed keys as the oldest, in storage order", () => {
    const backing = new TinyStorage();
    backing.setItem("c:old1", "1");
    backing.setItem("other", "x");
    backing.setItem("c:old2", "2");
    const store = createLRUStorage(backing, { prefix: "c:", maxEntries: 3 });

    expect(store.keys()).toEqual(["old1", "old2"]);

    store.setItem("new1", "3");
    expect(store.setItem("new2", "4")).toEqual(["old1"]);
    expect(store.keys()).toEqual(["old2", "new1", "new2"]);
    expect(backing.getItem("other")).toBe("x");
  });

  test("forgets keys that were removed behind its back", () => {
    const backing = new TinyStorage();
    const store = createLRUStorage(backing);

    store.setItem("a", "1");
    store.setItem("b", "2");
    backing.removeItem("a");

    expect(store.getItem("a")).toBeNull();
    expect(store.keys()).toEqual(["b"]);
  });

  test("removeItem and clear", () => {
    const backing = new TinyStorage();
    backing.setItem("keep", "me");
    const store = createLRUStorage(backing, { prefix: "c:" });

    store.setItem("a", "1");
    store.setItem("b", "2");
    store.removeItem("a");
    expect(store.keys()).toEqual(["b"]);
    expect(backing.getItem("c:a")).toBeNull();

    store.clear();
    expect(store.keys()).toEqual([]);
    expect(backing.length).toBe(1);
    expect(backing.getItem("keep")).toBe("me");
  });
});
```


