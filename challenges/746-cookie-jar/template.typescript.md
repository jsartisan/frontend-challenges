```ts index.ts 
export class CookieJar {
  /** The path of the page that reads the cookies, like `location.pathname`. */
  path: string;

  constructor(path = "/") {
    this.path = path;
  }

  get cookie(): string {
    return "";
  }

  set cookie(value: string) {}
}
```

```ts index.test.ts 
import { CookieJar } from "./index";

describe("CookieJar", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("starts empty", () => {
    expect(new CookieJar().cookie).toBe("");
  });

  test("setting adds one cookie at a time, in the order they were set", () => {
    const jar = new CookieJar();
    jar.cookie = "theme=dark";
    jar.cookie = "lang=en";
    expect(jar.cookie).toBe("theme=dark; lang=en");
  });

  test("trims spaces around the name and value", () => {
    const jar = new CookieJar();
    jar.cookie = "  theme =  dark  ";
    expect(jar.cookie).toBe("theme=dark");
  });

  test("only the first = splits the name from the value", () => {
    const jar = new CookieJar();
    jar.cookie = "token=a=b==";
    expect(jar.cookie).toBe("token=a=b==");
  });

  test("ignores input with no = or with an empty name", () => {
    const jar = new CookieJar();
    jar.cookie = "justtext";
    jar.cookie = "=orphan";
    jar.cookie = "ok=1";
    expect(jar.cookie).toBe("ok=1");
  });

  test("allows an empty value", () => {
    const jar = new CookieJar();
    jar.cookie = "flag=";
    expect(jar.cookie).toBe("flag=");
  });

  test("setting the same name again replaces the value but keeps its place", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1";
    jar.cookie = "b=2";
    jar.cookie = "a=3";
    expect(jar.cookie).toBe("a=3; b=2");
  });

  test("names are case-sensitive", () => {
    const jar = new CookieJar();
    jar.cookie = "id=1";
    jar.cookie = "ID=2";
    expect(jar.cookie).toBe("id=1; ID=2");
  });

  test("max-age expires the cookie after that many seconds", () => {
    const jar = new CookieJar();
    jar.cookie = "session=abc; max-age=10";
    jar.cookie = "keep=1";
    jest.advanceTimersByTime(9999);
    expect(jar.cookie).toBe("session=abc; keep=1");
    jest.advanceTimersByTime(1);
    expect(jar.cookie).toBe("keep=1");
  });

  test("attribute names are case-insensitive and ignore surrounding spaces", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1;   MAX-AGE = 5 ;path=/";
    jest.advanceTimersByTime(5000);
    expect(jar.cookie).toBe("");
  });

  test("max-age=0 or a negative max-age deletes an existing cookie", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1";
    jar.cookie = "b=2";
    jar.cookie = "c=3";
    jar.cookie = "a=; max-age=0";
    jar.cookie = "c=x; max-age=-1";
    expect(jar.cookie).toBe("b=2");
  });

  test("an already-expired cookie is never stored", () => {
    const jar = new CookieJar();
    jar.cookie = "ghost=1; max-age=0";
    expect(jar.cookie).toBe("");
  });

  test("a non-integer max-age is ignored", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1; max-age=soon";
    jar.cookie = "b=2; max-age=1.5";
    jest.advanceTimersByTime(1000 * 60 * 60 * 24 * 365);
    expect(jar.cookie).toBe("a=1; b=2");
  });

  test("expires sets an absolute expiry date", () => {
    const jar = new CookieJar();
    jar.cookie = "promo=yes; expires=Thu, 01 Jan 2026 00:01:00 GMT";
    jest.advanceTimersByTime(59_999);
    expect(jar.cookie).toBe("promo=yes");
    jest.advanceTimersByTime(1);
    expect(jar.cookie).toBe("");
  });

  test("an expires date in the past deletes the cookie", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1";
    jar.cookie = "a=1; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    expect(jar.cookie).toBe("");
  });

  test("an invalid expires date is ignored", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1; expires=not a date";
    jest.advanceTimersByTime(1000 * 60 * 60 * 24 * 365);
    expect(jar.cookie).toBe("a=1");
  });

  test("max-age wins over expires, whichever comes first", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=60";
    jar.cookie = "b=2; max-age=1; expires=Fri, 01 Jan 2027 00:00:00 GMT";
    expect(jar.cookie).toBe("a=1; b=2");
    jest.advanceTimersByTime(1000);
    expect(jar.cookie).toBe("a=1");
    jest.advanceTimersByTime(59_000);
    expect(jar.cookie).toBe("");
  });

  test("setting a cookie again resets its expiry", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1; max-age=10";
    jest.advanceTimersByTime(8000);
    jar.cookie = "a=2";
    jest.advanceTimersByTime(1000 * 60 * 60);
    expect(jar.cookie).toBe("a=2");
  });

  test("other attributes like Secure, SameSite and Domain are ignored", () => {
    const jar = new CookieJar();
    jar.cookie = "a=1; Secure; HttpOnly; SameSite=Lax; Domain=example.com";
    expect(jar.cookie).toBe("a=1");
  });

  test("a cookie with a path is only visible on that path and below it", () => {
    const jar = new CookieJar("/docs/intro");
    jar.cookie = "doc=1; path=/docs";
    jar.cookie = "admin=1; path=/admin";
    expect(jar.cookie).toBe("doc=1");

    jar.path = "/docs";
    expect(jar.cookie).toBe("doc=1");
    jar.path = "/admin/users";
    expect(jar.cookie).toBe("admin=1");
    jar.path = "/";
    expect(jar.cookie).toBe("");
  });

  test("path matching works on whole segments", () => {
    const jar = new CookieJar("/docsearch");
    jar.cookie = "doc=1; path=/docs";
    jar.cookie = "slash=1; path=/docs/";
    expect(jar.cookie).toBe("");
    jar.path = "/docs/";
    expect(jar.cookie).toBe("slash=1; doc=1");
  });

  test("the path defaults to / and must start with /", () => {
    const jar = new CookieJar("/shop/cart");
    jar.cookie = "a=1";
    jar.cookie = "b=2; path=shop";
    jar.path = "/anything";
    expect(jar.cookie).toBe("a=1; b=2");
  });

  test("the same name on different paths makes two cookies", () => {
    const jar = new CookieJar("/docs/intro");
    jar.cookie = "id=root";
    jar.cookie = "id=docs; path=/docs";
    expect(jar.cookie).toBe("id=docs; id=root");

    jar.cookie = "id=; path=/docs; max-age=0";
    expect(jar.cookie).toBe("id=root");
  });

  test("cookies with longer paths come first, then by creation order", () => {
    const jar = new CookieJar("/a/b/c");
    jar.cookie = "root1=1";
    jar.cookie = "ab=1; path=/a/b";
    jar.cookie = "a=1; path=/a";
    jar.cookie = "root2=1; path=/";
    jar.cookie = "abc=1; path=/a/b/c";
    jar.cookie = "ab2=1; path=/a/b";
    expect(jar.cookie).toBe("abc=1; ab=1; ab2=1; a=1; root1=1; root2=1");
  });

  test("each jar has its own cookies", () => {
    const one = new CookieJar();
    const two = new CookieJar();
    one.cookie = "a=1";
    expect(two.cookie).toBe("");
  });
});
```


