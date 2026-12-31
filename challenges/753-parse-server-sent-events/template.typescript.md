```ts index.ts 
export type SSEEvent = { event: string; data: string; id: string };

export function parseSSE(chunks: AsyncIterable<string>): AsyncGenerator<SSEEvent> {}
```

```ts index.test.ts 
import { parseSSE, SSEEvent } from "./index";

async function* fromChunks(chunks: string[]) {
  for (const chunk of chunks) {
    await Promise.resolve();
    yield chunk;
  }
}

async function collect(chunks: string[]) {
  const events: SSEEvent[] = [];
  for await (const event of parseSSE(fromChunks(chunks))) events.push(event);
  return events;
}

// A source you drive by hand. Every call to next() waits until you
// push a chunk, end the source or make it fail.
function controlled() {
  const pending: Array<{
    resolve: (r: IteratorResult<string>) => void;
    reject: (e: unknown) => void;
  }> = [];
  const state = { nextCalls: 0, returnCalls: 0 };
  const take = () => {
    const p = pending.shift();
    if (!p) throw new Error("No next() call is waiting on this source");
    return p;
  };
  const iterator: AsyncIterator<string> = {
    next() {
      state.nextCalls++;
      return new Promise((resolve, reject) => pending.push({ resolve, reject }));
    },
    return() {
      state.returnCalls++;
      return Promise.resolve({ value: undefined, done: true });
    },
  };
  return {
    iterable: { [Symbol.asyncIterator]: () => iterator } as AsyncIterable<string>,
    state,
    push: (chunk: string) => take().resolve({ value: chunk, done: false }),
    end: () => take().resolve({ value: undefined, done: true }),
    fail: (error: unknown) => take().reject(error),
  };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("parseSSE", () => {
  test("parses a single event", async () => {
    expect(await collect(["data: hello\n\n"])).toEqual([
      { event: "message", data: "hello", id: "" },
    ]);
  });

  test("parses several events in a row", async () => {
    expect(await collect(["data: one\n\ndata: two\n\n"])).toEqual([
      { event: "message", data: "one", id: "" },
      { event: "message", data: "two", id: "" },
    ]);
  });

  test("joins multiple data lines with a newline", async () => {
    expect(await collect(["data: line 1\ndata: line 2\ndata: line 3\n\n"])).toEqual([
      { event: "message", data: "line 1\nline 2\nline 3", id: "" },
    ]);
  });

  test("uses the event field as the type, and resets it after each event", async () => {
    expect(
      await collect(["event: price\ndata: 42\n\ndata: plain\n\n"]),
    ).toEqual([
      { event: "price", data: "42", id: "" },
      { event: "message", data: "plain", id: "" },
    ]);
  });

  test("keeps the last id for later events until it changes", async () => {
    expect(
      await collect([
        "id: 7\ndata: a\n\ndata: b\n\nid: 8\ndata: c\n\nid\ndata: d\n\n",
      ]),
    ).toEqual([
      { event: "message", data: "a", id: "7" },
      { event: "message", data: "b", id: "7" },
      { event: "message", data: "c", id: "8" },
      { event: "message", data: "d", id: "" },
    ]);
  });

  test("ignores comment lines", async () => {
    expect(
      await collect([": keep-alive\n:\ndata: hi\n: in the middle\ndata: there\n\n"]),
    ).toEqual([{ event: "message", data: "hi\nthere", id: "" }]);
  });

  test("removes only one space after the colon", async () => {
    expect(
      await collect(["data:no space\n\ndata:  two spaces\n\n"]),
    ).toEqual([
      { event: "message", data: "no space", id: "" },
      { event: "message", data: " two spaces", id: "" },
    ]);
  });

  test("keeps colons that are part of the value", async () => {
    expect(await collect(['data: {"time":"10:30"}\n\n'])).toEqual([
      { event: "message", data: '{"time":"10:30"}', id: "" },
    ]);
  });

  test("treats a line without a colon as a field with an empty value", async () => {
    expect(await collect(["data\ndata\n\n"])).toEqual([
      { event: "message", data: "\n", id: "" },
    ]);
  });

  test("dispatches an event whose data is an empty string", async () => {
    expect(await collect(["data:\n\n"])).toEqual([
      { event: "message", data: "", id: "" },
    ]);
  });

  test("skips events without data, and their type does not leak", async () => {
    expect(
      await collect(["event: ping\n\n\n\ndata: real\n\n"]),
    ).toEqual([{ event: "message", data: "real", id: "" }]);
  });

  test("an id without data is still remembered", async () => {
    expect(await collect(["id: 3\n\ndata: x\n\n"])).toEqual([
      { event: "message", data: "x", id: "3" },
    ]);
  });

  test("ignores unknown fields and retry", async () => {
    expect(
      await collect(["retry: 3000\nfoo: bar\nDATA: shout\ndata: ok\n\n"]),
    ).toEqual([{ event: "message", data: "ok", id: "" }]);
  });

  test("accepts \\r\\n and \\r line endings", async () => {
    expect(
      await collect(["data: crlf\r\n\r\ndata: cr\r\rdata: mixed\r\n\n"]),
    ).toEqual([
      { event: "message", data: "crlf", id: "" },
      { event: "message", data: "cr", id: "" },
      { event: "message", data: "mixed", id: "" },
    ]);
  });

  test("drops an unfinished event when the stream ends", async () => {
    expect(await collect(["data: done\n\ndata: cut off\n"])).toEqual([
      { event: "message", data: "done", id: "" },
    ]);
    expect(await collect(["data: no newline at all"])).toEqual([]);
  });

  test("gives the same result however the stream is split into chunks", async () => {
    const stream =
      ": hello\r\nevent: update\r\nid: 1\r\ndata: first\r\ndata: second\r\n\r\n" +
      "data:  spaced\r\rid\ndata: last\n\n";
    const expected = await collect([stream]);
    expect(expected).toEqual([
      { event: "update", data: "first\nsecond", id: "1" },
      { event: "message", data: " spaced", id: "1" },
      { event: "message", data: "last", id: "" },
    ]);

    for (let i = 1; i < stream.length; i++) {
      expect(await collect([stream.slice(0, i), stream.slice(i)])).toEqual(expected);
    }
    expect(await collect(stream.split(""))).toEqual(expected);
  });

  test("a \\r at the end of one chunk and \\n at the start of the next is one line ending", async () => {
    expect(await collect(["data: a\r", "\ndata: b\r", "\n\r", "\n"])).toEqual([
      { event: "message", data: "a\nb", id: "" },
    ]);
  });

  test("does not read the source before the first next()", async () => {
    const source = controlled();
    const events = parseSSE(source.iterable);
    await flush();
    expect(source.state.nextCalls).toBe(0);

    const first = events.next();
    await flush();
    expect(source.state.nextCalls).toBe(1);
    source.push("data: x\n\n");
    expect(await first).toEqual({
      value: { event: "message", data: "x", id: "" },
      done: false,
    });
  });

  test("yields each event as soon as its blank line arrives", async () => {
    const source = controlled();
    const events = parseSSE(source.iterable);

    let settled = false;
    const first = events.next().then((r) => {
      settled = true;
      return r;
    });
    await flush();
    source.push("data: tok");
    await flush();
    source.push("en 1\n");
    await flush();
    expect(settled).toBe(false);

    source.push("\ndata: token 2\n");
    expect(await first).toEqual({
      value: { event: "message", data: "token 1", id: "" },
      done: false,
    });

    const second = events.next();
    await flush();
    source.push("\n");
    expect(await second).toEqual({
      value: { event: "message", data: "token 2", id: "" },
      done: false,
    });

    const third = events.next();
    await flush();
    source.end();
    expect(await third).toEqual({ value: undefined, done: true });
  });

  test("closes the source when the consumer stops early", async () => {
    const source = controlled();
    const events = parseSSE(source.iterable);
    const seen: string[] = [];

    const loop = (async () => {
      for await (const event of events) {
        seen.push(event.data);
        break;
      }
    })();
    await flush();
    source.push("data: only this\n\ndata: not this\n\n");
    await loop;

    expect(seen).toEqual(["only this"]);
    expect(source.state.returnCalls).toBe(1);
  });

  test("rejects when the source fails", async () => {
    const source = controlled();
    const events = parseSSE(source.iterable);

    const first = events.next();
    await flush();
    source.push("data: ok\n\n");
    expect((await first).value).toEqual({ event: "message", data: "ok", id: "" });

    const second = events.next();
    await flush();
    source.fail(new Error("connection lost"));
    await expect(second).rejects.toThrow("connection lost");
  });
});
```


