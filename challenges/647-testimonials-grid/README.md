<!--info-header-start--><h1>Testimonials Grid <img src="https://img.shields.io/badge/-medium-d9901a" alt="medium"/> <img src="https://img.shields.io/badge/-%23css-999" alt="#css"/> <img src="https://img.shields.io/badge/-%23layout-999" alt="#layout"/> <img src="https://img.shields.io/badge/-%23grid-999" alt="#grid"/></h1><blockquote><p>by Pawan Kumar <a href="https://github.com/jsartisan" target="_blank">@jsartisan</a></p></blockquote><p><a href="https://frontend-challenges.pawan.dev/challenges/647-testimonials-grid" target="_blank"><img src="https://img.shields.io/badge/-Take%20the%20Challenge-0d99ff?logo=javascript&logoColor=white" alt="Take the Challenge"/></a> </p><!--info-header-end-->

Testimonial walls are a common marketing section: a handful of quote cards of different sizes arranged in a grid that reflows from a single column on a phone to an asymmetric "bento" layout on a desktop. It is a good exercise in CSS Grid, especially named areas and items that span several tracks.

You are given the markup for five testimonial cards. Write only CSS in `styles.css` (no JavaScript, and no changes to the HTML) so that the page meets these requirements.

**The grid**

- The `.testimonials` container is at most `1110px` wide and centered horizontally.
- The gap between cards is `1.5rem`, both between rows and between columns.
- Below `600px`, the cards are stacked in a single column, in source order, each taking the full width.
- From `600px` to `1023px`, use two equal columns: card 1 spans the full first row, cards 2 and 3 sit side by side in the second row, and cards 4 and 5 each take a full row below them.
- From `1024px` up, use four equal columns and two rows, laid out like the diagram below: card 1 spans columns 1–2 of the first row, card 2 sits in column 3 of the first row, card 3 sits in column 1 of the second row, card 4 spans columns 2–3 of the second row, and card 5 fills column 4 across both rows.
- Cards that share a row have the same height, and card 5 on the desktop layout is exactly as tall as both rows plus the gap.
- Don't change the visual order with `order` or by reordering the HTML. Screen reader and keyboard users read the cards in source order, so the placement must come from the grid itself. Hint: `grid-template-areas` makes the three layouts easy to read.

```text
≥ 1024px

┌─────────────────────┐ ┌─────────┐ ┌─────────┐
│ 1                   │ │ 2       │ │ 5       │
│                     │ │         │ │         │
└─────────────────────┘ └─────────┘ │         │
┌─────────┐ ┌─────────────────────┐ │         │
│ 3       │ │ 4                   │ │         │
│         │ │                     │ │         │
└─────────┘ └─────────────────────┘ └─────────┘

600px – 1023px          < 600px

┌─────────────────┐     ┌───────┐
│ 1               │     │ 1     │
└─────────────────┘     └───────┘
┌───────┐ ┌───────┐     ┌───────┐
│ 2     │ │ 3     │     │ 2     │
└───────┘ └───────┘     └───────┘
┌─────────────────┐        ...
│ 4               │     ┌───────┐
└─────────────────┘     │ 5     │
┌─────────────────┐     └───────┘
│ 5               │
└─────────────────┘
```

**The cards**

- Give every card some inner padding and rounded corners.
- In each card's header (`.author`), the avatar is a `40px` circle with the initials centered in it. The name and the role are stacked on top of each other to the right of the avatar, and the pair is vertically centered against it.

The colors and typography are already provided, so you can focus on the layout.

Credit: the idea comes from the Frontend Mentor challenge [Testimonials grid section](https://www.frontendmentor.io/challenges/testimonials-grid-section-Nnw6J7Un7). This version uses its own markup, content and requirements.


<!--info-footer-start--><br><a href="../../README.md" target="_blank"><img src="https://img.shields.io/badge/-Back-grey" alt="Back"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues/new?template=answer.md&labels=answer,647,vanilla&title=647%20-%20Testimonials%20Grid%20-%20vanilla&body=" target="_blank"><img src="https://img.shields.io/badge/-Share%20your%20Solutions-teal" alt="Share your Solutions"/></a> <a href="https://github.com/jsartisan/frontend-challenges/issues?q=label%3A647+label%3Aanswer+sort%3Areactions-%2B1-desc" target="_blank"><img src="https://img.shields.io/badge/-Check%20out%20Solutions-de5a77?logo=awesome-lists&logoColor=white" alt="Check out Solutions"/></a> <!--info-footer-end-->