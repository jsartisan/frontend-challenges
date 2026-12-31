Server-Sent Events (SSE) are how many apps stream data from a server: live scores, notifications, and the token-by-token replies of AI chat apps. The browser's `EventSource` handles it for you, but it only supports GET requests without a body, so many apps read the response of a `fetch()` themselves and parse the stream by hand.

An SSE stream is plain text, made of lines. Lines are grouped into events, and a blank line ends an event:

```
: this line is a comment
event: score
id: 41
data: {"home": 2,
data:  "away": 1}

data: goal!

```

Write `parseSSE(chunks)`. It takes an async iterable of text chunks, as they come off the network, and returns an async generator of events shaped `{ event, data, id }`.

```ts
for await (const e of parseSSE(response.body.pipeThrough(new TextDecoderStream()))) {
  console.log(e);
}
// { event: "score", data: '{"home": 2,\n "away": 1}', id: "41" }
// { event: "message", data: "goal!", id: "41" }
```

The rules:

- A line ends with `\n`, `\r\n` or a lone `\r`.
- A line that starts with `:` is a comment. Ignore it.
- Otherwise the part before the first `:` is the field name and the rest is the value. If the value starts with a space, remove that one space (only one). A line with no `:` at all is a field with an empty value.
- `data`: add the value plus a `\n` to the event's data.
- `event`: set the event's type.
- `id`: remember the value as the last event id. It stays for later events until another `id` line changes it (an empty value resets it to `""`).
- Ignore any other field, including `retry`. Field names are case-sensitive.
- A blank line dispatches the event: if the data is empty (no `data` line was seen) skip it, otherwise yield `{ event: type or "message", data: data without its final "\n", id: last event id }`. Either way, clear the data and the type for the next event.
- When the stream ends, drop an event that never got its blank line.

Chunks can be split anywhere: in the middle of a field, a value, or between the `\r` and `\n` of one line ending. The result must not depend on where the splits fall.

Yield each event as soon as its blank line arrives, without waiting for the rest of the stream. Don't read the source before the first `next()` call, and if the consumer stops early (for example with `break`), close the source. If the source throws, the generator rejects with that error.
