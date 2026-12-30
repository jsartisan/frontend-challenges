<!--info-header-start--><h1>Star Rating <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23react-999" alt="#react"/> <img src="https://img.shields.io/badge/-%23ui--coding-999" alt="#ui-coding"/> <img src="https://img.shields.io/badge/-%23accessibility-999" alt="#accessibility"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/634-star-rating" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Build a `StarRating` component that lets the user pick a score by clicking on stars, like the ones you see under a product review.

```jsx
<StarRating max={5} value={rating} onChange={setRating} />
```

Props:

- `max`: how many stars to show. Defaults to `5`.
- `value`: the current rating, from `0` (nothing picked) to `max`. The component is **controlled**: the parent owns the value.
- `onChange(next)`: called with the new rating whenever the user picks one.

Mouse behaviour:

- Clicking the Nth star calls `onChange(N)`. Stars `1..N` are drawn as filled.
- Clicking the star that is already selected clears the rating and calls `onChange(0)`.
- Hovering over the Nth star previews the rating: stars `1..N` look filled, but `onChange` is **not** called. When the mouse leaves the whole group, the stars go back to showing `value`.

Every star has the class `star`. A star that is drawn filled (because of `value` or the hover preview) also has the class `filled`.

Accessibility:

A rating is a "pick one of N" control, so expose it like a radio group:

- The wrapper has `role="radiogroup"` and `aria-label="Rating"`.
- Each star has `role="radio"`, `aria-checked` set to `true` only for the selected star, and an accessible name like `"1 star"`, `"2 stars"`, ... `"5 stars"`.
- Only one star is in the tab order (roving tabindex): the selected star has `tabIndex={0}` and every other star has `tabIndex={-1}`. If nothing is selected, the first star is the tabbable one.
- With focus inside the group:
  - `ArrowRight` / `ArrowUp` selects the next star (stops at `max`).
  - `ArrowLeft` / `ArrowDown` selects the previous star (stops at `1`).
  - `Home` selects the first star, `End` selects the last.
  - After a key press, focus moves to the newly selected star.

### Example

```jsx
function Review() {
  const [rating, setRating] = useState(0);
  return (
    <>
      <StarRating value={rating} onChange={setRating} />
      <p>{rating ? `You rated this ${rating}/5` : "Not rated yet"}</p>
    </>
  );
}
```

Hover the 4th star and four stars light up. Move the mouse away and they go dark again. Click the 4th star and the text says "You rated this 4/5". Press `ArrowLeft` and it drops to 3, with focus on the 3rd star.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,634,react&title=634%20-%20Star%20Rating%20-%20react&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A634+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->