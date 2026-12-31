# Solution tab

A challenge with a `solution.md` next to its `README.md` gets a Solution tab beside Description. The walkthrough shows one step at a time, and each step can hold a runnable Sandpack demo that starts from the challenge's own files: a JavaScript demo runs the challenge's tests, a React demo renders a live preview.

## Sub-features

- `solution-steps` shows step 1 first; "Next: <title>" reveals one more step, "Show all steps" reveals the rest.
- `solution-tests` runs a demo's code against the challenge's test file (inherited, not copied into `solution.md`).
- `solution-preview` renders a React demo that inherits the challenge's `App.jsx`.

## How to get to it (user POV)

Open `/challenges/86-chunk`, `/challenges/10-classnames` or `/challenges/531-stopwatch` and click the Solution tab. Challenges without `solution.md` have no Solution tab.

## Driving it with Playwright

Journey: `solution-tab`. It opens Chunk's Solution tab, waits for step 1's tests (3 pass), reveals step 2 (6 pass), then opens Stopwatch, shows all steps, starts the last demo and checks the time ticks and that clicking the timer stops it.

## Gotchas

- The tab ignores clicks until the page hydrates; the journey clicks until `aria-selected` is true.
- The editor's own Preview panel is also a `tabpanel` with a `Sandpack Preview` iframe. Scope demo iframes to the tabpanel that contains "Step 1.".
- A demo creates its preview iframe only once scrolled into view (Sandpack's lazy init).
