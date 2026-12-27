```ts index.ts 
export type ListFormatOptions = {
  sorted?: boolean;
  unique?: boolean;
  limit?: number;
  oxfordComma?: boolean;
};

export function listFormat(
  items: string[],
  options: ListFormatOptions = {},
): string {}
```

```ts index.test.ts 
import { listFormat } from "./index";

describe("listFormat", () => {
  it("returns an empty string for an empty list", () => {
    expect(listFormat([])).toBe("");
  });

  it("returns a single item as is", () => {
    expect(listFormat(["Mia"])).toBe("Mia");
  });

  it("joins two items with 'and'", () => {
    expect(listFormat(["Mia", "Theo"])).toBe("Mia and Theo");
  });

  it("uses commas before the last 'and'", () => {
    expect(listFormat(["Mia", "Theo", "Ana", "Raj"])).toBe(
      "Mia, Theo, Ana and Raj",
    );
  });

  it("skips empty and whitespace-only strings", () => {
    expect(listFormat(["", "Mia", "   ", "Theo", ""])).toBe("Mia and Theo");
    expect(listFormat(["", "  "])).toBe("");
  });

  it("does not mutate the input array", () => {
    const items = ["Theo", "Mia", "Mia"];
    listFormat(items, { sorted: true, unique: true, limit: 1 });
    expect(items).toEqual(["Theo", "Mia", "Mia"]);
  });

  describe("sorted", () => {
    it("sorts items alphabetically", () => {
      expect(listFormat(["Theo", "Ana", "Mia"], { sorted: true })).toBe(
        "Ana, Mia and Theo",
      );
    });

    it("keeps the original order by default", () => {
      expect(listFormat(["Theo", "Ana", "Mia"])).toBe("Theo, Ana and Mia");
    });
  });

  describe("unique", () => {
    it("removes duplicates and keeps the first occurrence", () => {
      expect(listFormat(["Theo", "Mia", "Theo", "Ana", "Mia"], { unique: true })).toBe(
        "Theo, Mia and Ana",
      );
    });

    it("keeps duplicates by default", () => {
      expect(listFormat(["Mia", "Mia"])).toBe("Mia and Mia");
    });

    it("works together with sorted", () => {
      expect(
        listFormat(["Theo", "Mia", "Theo", "Ana"], { unique: true, sorted: true }),
      ).toBe("Ana, Mia and Theo");
    });
  });

  describe("limit", () => {
    it("summarises the rest as 'N others'", () => {
      expect(listFormat(["Mia", "Theo", "Ana", "Raj", "Lea"], { limit: 2 })).toBe(
        "Mia, Theo and 3 others",
      );
    });

    it("uses the singular for exactly one hidden item", () => {
      expect(listFormat(["Mia", "Theo", "Ana"], { limit: 2 })).toBe(
        "Mia, Theo and 1 other",
      );
    });

    it("works with a limit of 1", () => {
      expect(listFormat(["Mia", "Theo", "Ana"], { limit: 1 })).toBe(
        "Mia and 2 others",
      );
    });

    it("ignores a limit that is not smaller than the list", () => {
      expect(listFormat(["Mia", "Theo", "Ana"], { limit: 3 })).toBe(
        "Mia, Theo and Ana",
      );
      expect(listFormat(["Mia", "Theo"], { limit: 10 })).toBe("Mia and Theo");
    });

    it("ignores a limit below 1", () => {
      expect(listFormat(["Mia", "Theo", "Ana"], { limit: 0 })).toBe(
        "Mia, Theo and Ana",
      );
      expect(listFormat(["Mia", "Theo", "Ana"], { limit: -2 })).toBe(
        "Mia, Theo and Ana",
      );
    });

    it("counts items after empty strings are dropped and duplicates removed", () => {
      expect(
        listFormat(["Mia", "", "Mia", "Theo", "Ana"], { unique: true, limit: 2 }),
      ).toBe("Mia, Theo and 1 other");
    });

    it("applies the limit after sorting", () => {
      expect(listFormat(["Theo", "Raj", "Ana", "Mia"], { sorted: true, limit: 2 })).toBe(
        "Ana, Mia and 2 others",
      );
    });
  });

  describe("oxfordComma", () => {
    it("adds a comma before the last 'and' for three or more parts", () => {
      expect(listFormat(["Mia", "Theo", "Ana"], { oxfordComma: true })).toBe(
        "Mia, Theo, and Ana",
      );
      expect(
        listFormat(["Mia", "Theo", "Ana", "Raj"], { oxfordComma: true, limit: 2 }),
      ).toBe("Mia, Theo, and 2 others");
    });

    it("never adds a comma between two parts", () => {
      expect(listFormat(["Mia", "Theo"], { oxfordComma: true })).toBe("Mia and Theo");
      expect(listFormat(["Mia", "Theo"], { oxfordComma: true, limit: 1 })).toBe(
        "Mia and 1 other",
      );
    });
  });
});
```


