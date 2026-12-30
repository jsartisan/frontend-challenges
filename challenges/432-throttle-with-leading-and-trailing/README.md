<!--info-header-start--><h1>Throttle with Leading and Trailing <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23throttle-999" alt="#throttle"/> <img src="https://img.shields.io/badge/-%23performance-999" alt="#performance"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/432-throttle-with-leading-and-trailing" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Implement a utility function `throttle` that limits how often a target function can be invoked, supporting **both** leading and trailing execution.

### Requirements

* Signature:

  ```ts
  function throttle<T extends (...args: any[]) => any>(
    fn: T,
    delay: number,
    options?: {
      leading?: boolean;  // default = true
      trailing?: boolean; // default = true
    },
  ): (...args: Parameters<T>) => ReturnType<T> | void;
  ```

* **Leading call** — if `leading` is `true`, the target function is invoked immediately on the first call.
* **Trailing call** — if `trailing` is `true`, the target function is invoked once more with the last arguments after the delay elapses.
* Subsequent calls within the `delay` window are ignored except for updating the arguments for the trailing call.
* If both `leading` and `trailing` are `false`, the wrapper should behave as a no-op throttle (simply returning `fn`).
* Return value for throttled calls should match the return type of `fn` when a call is actually executed; otherwise `undefined`.

### Example

```ts
const fn = jest.fn();
const throttled = throttle(fn, 100, { leading: true, trailing: true });

throttled('A'); // executes immediately → fn('A')
throttled('B'); // ignored, but stores args for trailing

// after ~100 ms → fn('B') executes once
```


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,432,typescript&title=432%20-%20Throttle%20with%20Leading%20and%20Trailing%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A432+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->