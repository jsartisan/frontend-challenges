<!--info-header-start--><h1>OTP Input <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/> <img src="https://img.shields.io/badge/-%23forms-999" alt="#forms"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/730-otp-input" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build an `OtpInput` component: the row of single-digit boxes you see when a site texts you a one-time code. The user should be able to type the code, fix a mistake, or paste the whole code at once, and the component tells its parent when every box is filled.

```jsx
<OtpInput length={6} onComplete={(code) => console.log("verify", code)} />
```

Props:

- `length`: how many boxes to render. Defaults to `6`. You can assume it does not change after the first render.
- `onComplete(code)`: optional. Called with the full code as a string, such as `"482913"`, at the moment the last empty box gets filled.

Rendering:

- A wrapper with `role="group"` and `aria-label="One-time code"`.
- Inside it, `length` text inputs. Each one has:
  - `type="text"` and `inputMode="numeric"`, so phones show a number pad
  - `aria-label="Digit <n> of <length>"`, 1-based, such as `Digit 1 of 6`
  - at most one digit as its value
- The first input has `autoComplete="one-time-code"`, so browsers can offer the code from an SMS.

Typing:

- Typing a digit into a box puts it in that box and moves focus to the next box. On the last box, focus stays put.
- Typing a digit into a box that already has one replaces it, then moves focus forward the same way.
- Anything that is not a digit (`0` to `9`) is ignored: the box does not change and focus does not move.

Editing:

- **Backspace** on a box with a digit clears that box, and focus stays there.
- **Backspace** on an empty box clears the previous box and moves focus to it. On the first box it does nothing.
- **ArrowLeft** and **ArrowRight** move focus to the previous or next box, stopping at the ends. They never change a value.

Pasting:

- Pasting into a box keeps only the digits from the pasted text and fills boxes one by one, starting at the box that has focus. Digits that do not fit are dropped.
- After the paste, focus moves to the box right after the last one filled, or stays on the last box if the code reached the end.
- If the pasted text has no digits, nothing changes.

`onComplete`:

- Call it once when the code goes from having an empty box to every box filled, whether that came from typing or pasting.
- Replacing a digit while every box stays filled does not call it again.
- If a box is cleared and then filled again, it is called again with the new code.

### Example

With `length={4}`:

1. The user focuses the first box and types `1`, `2`, `3`. The boxes read `1 2 3 _` and focus is on the fourth box.
2. They press **Backspace** twice. The fourth box is empty, so the first press clears the third box and moves focus there. The second press finds the third box empty and clears the second. The boxes read `1 _ _ _` with focus on the second box.
3. They paste `"9-8-7"`. The digits `987` fill boxes 2 to 4, giving `1 9 8 7`. Focus stays on the last box and `onComplete("1987")` is called.
4. They click the second box and type `5`. The boxes read `1 5 8 7`, but `onComplete` is not called again because the code never had an empty box.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,730,react&title=730%20-%20OTP%20Input%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A730+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->