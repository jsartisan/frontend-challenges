```ts index.ts 
export function highlightKeywords(text: string, keywords: string[]): string {}
```

```ts index.test.ts 
import { highlightKeywords } from "./index";

describe("highlightKeywords", () => {
  test("wraps a single match in <mark>", () => {
    expect(highlightKeywords("Hello world", ["world"])).toBe("Hello <mark>world</mark>");
  });

  test("wraps every occurrence of a keyword", () => {
    expect(highlightKeywords("cat, cat and cat", ["cat"])).toBe(
      "<mark>cat</mark>, <mark>cat</mark> and <mark>cat</mark>",
    );
  });

  test("matches without regard to case and keeps the original text", () => {
    expect(highlightKeywords("React and REACT and react", ["ReAcT"])).toBe(
      "<mark>React</mark> and <mark>REACT</mark> and <mark>react</mark>",
    );
  });

  test("matches inside words", () => {
    expect(highlightKeywords("frontend", ["end"])).toBe("front<mark>end</mark>");
  });

  test("returns the text unchanged when nothing matches", () => {
    expect(highlightKeywords("nothing here", ["zzz"])).toBe("nothing here");
    expect(highlightKeywords("nothing here", [])).toBe("nothing here");
    expect(highlightKeywords("", ["a"])).toBe("");
  });

  test("ignores empty keywords", () => {
    expect(highlightKeywords("abc", ["", "b"])).toBe("a<mark>b</mark>c");
  });

  test("merges overlapping matches of different keywords", () => {
    expect(highlightKeywords("JavaScript", ["Java", "aScr"])).toBe("<mark>JavaScr</mark>ipt");
  });

  test("merges a keyword that sits inside another", () => {
    expect(highlightKeywords("typescript", ["script", "rip"])).toBe("type<mark>script</mark>");
  });

  test("merges overlapping matches of the same keyword", () => {
    expect(highlightKeywords("aaaa", ["aa"])).toBe("<mark>aaaa</mark>");
    expect(highlightKeywords("abababa", ["aba"])).toBe("<mark>abababa</mark>");
  });

  test("merges matches that touch", () => {
    expect(highlightKeywords("foobar baz", ["foo", "bar"])).toBe("<mark>foobar</mark> baz");
  });

  test("keeps separate matches apart", () => {
    expect(highlightKeywords("foo bar", ["foo", "bar"])).toBe("<mark>foo</mark> <mark>bar</mark>");
  });

  test("does not depend on the order of keywords", () => {
    const a = highlightKeywords("the quick brown fox", ["quick", "ick b", "fox"]);
    const b = highlightKeywords("the quick brown fox", ["fox", "ick b", "quick"]);
    expect(a).toBe("the <mark>quick b</mark>rown <mark>fox</mark>");
    expect(b).toBe(a);
  });

  test("treats keywords as plain text, not patterns", () => {
    expect(highlightKeywords("cost: $5.00 (approx)", ["$5.00", "(", "."])).toBe(
      "cost: <mark>$5.00</mark> <mark>(</mark>approx)",
    );
    expect(highlightKeywords("a.b", ["."])).toBe("a<mark>.</mark>b");
  });

  test("escapes HTML in the text", () => {
    expect(highlightKeywords("<b>bold</b> & co", ["bold"])).toBe(
      "&lt;b&gt;<mark>bold</mark>&lt;/b&gt; &amp; co",
    );
  });

  test("matches special characters before escaping them", () => {
    expect(highlightKeywords("a < b && c", ["<", "&&"])).toBe(
      "a <mark>&lt;</mark> b <mark>&amp;&amp;</mark> c",
    );
    expect(highlightKeywords("x & y", ["amp"])).toBe("x &amp; y");
  });

  test("escapes quotes", () => {
    expect(highlightKeywords(`say "hi" it's`, ["hi"])).toBe(
      "say &quot;<mark>hi</mark>&quot; it&#39;s",
    );
  });
});
```


