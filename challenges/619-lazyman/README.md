<!--info-header-start--><h1>LazyMan <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23javascript-999" alt="#javascript"/> <img src="https://img.shields.io/badge/-%23promises-999" alt="#promises"/> <img src="https://img.shields.io/badge/-%23async-999" alt="#async"/> <img src="https://img.shields.io/badge/-%23event--loop-999" alt="#event-loop"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/619-lazyman" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Some APIs let you describe a whole sequence of work in one chained expression and only start doing it once you're done describing. Think of animation builders or test runners: you queue steps, some of them wait, and everything runs in order afterwards.

Build a tiny version of that. `LazyMan(name, log)` creates a person whose actions are recorded with chained calls and then played back one at a time. Every message is reported through the `log` callback.

```ts
LazyMan("Ada", console.log).eat("toast").sleep(2).eat("soup");
// Hi, I'm Ada.
// Eating toast.
// (2 seconds pass)
// Woke up after 2s.
// Eating soup.
```

`sleepFirst` is the impatient exception. No matter where it appears in the chain, its nap happens before anything else, even the greeting:

```ts
LazyMan("Ada", console.log).eat("cake").sleepFirst(1);
// (1 second passes)
// Woke up after 1s.
// Hi, I'm Ada.
// Eating cake.
```

**Requirements**

- `LazyMan(name, log)` queues the greeting `` `Hi, I'm ${name}.` `` as the first regular step.
- `eat(food)` queues `` `Eating ${food}.` ``.
- `sleep(seconds)` queues a pause. When the pause is over it logs `` `Woke up after ${seconds}s.` `` and only then does the next step run.
- `sleepFirst(seconds)` works like `sleep`, but the pause runs before the greeting and every other regular step. Several `sleepFirst` calls run in the order they were made.
- Every method returns the same object, so calls can be chained.
- Nothing runs synchronously. Playback starts after the current chain of calls has finished, so a `sleepFirst` at the end of the chain still counts.
- Steps run strictly one after another. Two sleeps add up, they don't overlap.
- Each `LazyMan` call has its own independent queue.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,619,typescript&title=619%20-%20LazyMan%20-%20typescript&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A619+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->