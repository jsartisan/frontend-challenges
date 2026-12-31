# Solution tab

A challenge with a `solution.md` next to its `README.md` gets a Solution tab beside Description. The walkthrough shows one step at a time, and each step can hold a runnable Sandpack demo that starts from the challenge's own files: a JavaScript demo runs the challenge's tests, a React demo renders a live preview.

## Sub-features

- `solution-steps` shows step 1 (a plan with no code) first; "Next: <title>" reveals one more step, "Show all steps" reveals the rest.
- `solution-tests` runs a demo's code against the challenge's test file (inherited, not copied into `solution.md`) and lists the tests as "N of M tests pass" with a mark per test.
- `solution-diff` highlights the lines that are new since the previous step's demo.
- `solution-copy` "Copy to my editor" puts a demo's code in the challenge editor and saves it to `localStorage`. When the editor holds code other than the starter code, it asks "Replace the code you wrote?" first.
- `solution-preview` renders a React demo that inherits the challenge's `App.jsx`.

## How to get to it (user POV)

Open `/challenges/86-chunk`, `/challenges/10-classnames` or `/challenges/531-stopwatch` and click the Solution tab. Challenges without `solution.md` have no Solution tab.

## Driving it with Playwright

Journey: `solution-tab`. It opens Chunk's Solution tab, checks the plan step has no demo, reveals step 2 (3 of 6 tests pass) and step 3 (6 of 6, with highlighted new lines), copies step 3 into the editor and checks `fc:/challenges/86-chunk-javascript`. Then it opens Stopwatch, shows all steps, starts the last demo and checks the time ticks and that clicking the timer stops it.

## Gotchas

- The tab ignores clicks until the page hydrates; the journey clicks until `aria-selected` is true.
- The editor's own Preview panel is also a `tabpanel` with a `Sandpack Preview` iframe. Scope demo iframes to the tabpanel that contains "Step 1.".
- A React demo creates its preview iframe only once scrolled into view (Sandpack's lazy init). Test demos start immediately (`initMode: "immediate"`), because their runner is hidden and never scrolls into view.
- Changed-line highlights are `.cm-line.bg-primary/15` elements.
