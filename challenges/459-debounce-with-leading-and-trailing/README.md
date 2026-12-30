<!--info-header-start--><h1>Debounce with Leading &amp; Trailing <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/459-debounce-with-leading-and-trailing" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build an enhanced `debounce` utility that mirrors Lodash‐style options for **`leading`** and **`trailing`** execution.

A debounced function delays invocation of `fn` until after it has not been called for `wait` milliseconds.  The optional `options` object fine-tunes this behaviour:

| Option    | Default | Description                                                     |
|-----------|---------|-----------------------------------------------------------------|
| `leading` | `false` | If `true`, invoke `fn` **immediately** on the first call.        |
| `trailing`| `true`  | If `true`, invoke `fn` **after** the final call in the window.   |

When **both** `leading` and `trailing` are `false`, `fn` is never executed.

### Signature

```ts
function debounce<F extends (...args: any[]) => any>(
  fn: F,
  wait: number,
  options?: {
    leading?: boolean;
    trailing?: boolean;
  }
): F & { cancel(): void };
```

### Behaviour Requirements

1. While the debounced wrapper is called repeatedly, schedule / reschedule timers so `fn` conforms to the `leading` and `trailing` semantics.
2. The wrapper returns the **result of the most recent actual execution** of `fn` (or `undefined` if never executed).
3. Provide a `cancel()` method that clears pending trailing invocations and resets internal state.
4. Assume `setTimeout` / `clearTimeout` are available (test harness may provide mocks).

### Timing Examples (wait = 3 ms)

```
Input calls timeline:   ─ A ─ B ─ C ─ ─ D ─ ─ ─ ─ ─ ─ E ─ ─ F ─ G

{leading:false, trailing:true}:          ─ ─ ─ ─ ─ ─ ─ ─ D ─ ─ ─ ─ ─ ─ ─ ─ ─ G
{leading:true, trailing:true}:           ─ A ─ ─ ─ ─ ─ ─ ─ D ─ ─ ─ E ─ ─ ─ ─ ─ ─ G
{leading:true, trailing:false}:          ─ A ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ E
{leading:false, trailing:false}:         (no output)
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,459,javascript&title=459%20-%20Debounce%20with%20Leading%20%26%20Trailing%20-%20javascript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A459+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->