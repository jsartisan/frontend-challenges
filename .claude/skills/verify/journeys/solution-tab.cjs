// Open a challenge's Solution tab, step through the walkthrough, see its Sandpack demos run
// (tests for a JavaScript challenge, a live preview for a React one), and copy a demo into the editor.

// The tab ignores clicks until the page hydrates, so click until the panel shows.
async function openSolution(page) {
  const tab = page.getByRole("tab", { name: "Solution" });
  for (let i = 0; i < 20 && (await tab.getAttribute("aria-selected")) !== "true"; i++) {
    await tab.click();
    await page.waitForTimeout(500);
  }
}

async function clickUntil(page, button, heading) {
  for (let i = 0; i < 20 && !(await heading.count()); i++) {
    await button.click();
    await page.waitForTimeout(500);
  }
}

module.exports = async ({ page, base, step, expect }) => {
  await page.goto(`${base}/challenges/86-chunk`);
  await page.getByRole("heading", { name: "#86 Chunk" }).waitFor();
  await openSolution(page);
  await page.getByRole("heading", { name: /Step 1\. Plan it before you code/ }).waitFor();
  expect(!(await page.getByText("Running the tests").count()), "the plan step has no demo");
  await step("chunk-plan", "step 1 is a plain-language plan with no code");

  await clickUntil(page, page.getByRole("button", { name: /^Next: Reject bad input/ }), page.getByRole("heading", { name: /Step 2\./ }));
  await page.getByText("3 of 6 tests pass").waitFor({ timeout: 90000 });
  await page.getByRole("heading", { name: /Step 2\./ }).scrollIntoViewIfNeeded();
  await step("chunk-step-2", "the first demo runs the challenge's own tests: 3 of 6 pass, listed by name");

  await page.getByRole("button", { name: /^Next: Walk the array/ }).click();
  await page.getByText("6 of 6 tests pass").waitFor({ timeout: 90000 });
  const changed = page.locator('[role=tabpanel] .cm-line.bg-primary\\/15');
  expect((await changed.count()) > 0, "lines new in step 3 are highlighted");
  await page.getByRole("heading", { name: /Step 3\./ }).scrollIntoViewIfNeeded();
  await step("chunk-step-3", `step 3 passes all 6 tests; ${await changed.count()} new lines highlighted`);

  await page.getByRole("button", { name: "Copy to my editor" }).last().click();
  await page.getByRole("button", { name: "Copied to your editor" }).waitFor();
  await page.locator(".monaco-editor .view-lines", { hasText: "array.slice" }).first().waitFor();
  const saved = await page.evaluate(() => localStorage.getItem("fc:/challenges/86-chunk-javascript"));
  expect(saved && saved.includes("array.slice"), `localStorage holds the copied code (got ${saved})`);
  await step("chunk-copied", "Copy to my editor put step 3's code in the editor and saved it");

  // the editor now holds code that isn't the starter, so copying step 2 over it asks first
  await page.getByRole("button", { name: "Copy to my editor" }).first().click();
  await page.getByText("Replace the code you wrote?").waitFor();
  await step("chunk-confirm", "copying over the reader's own code asks before replacing it");
  await page.getByRole("button", { name: "Cancel" }).click();
  const kept = await page.evaluate(() => localStorage.getItem("fc:/challenges/86-chunk-javascript"));
  expect(kept.includes("array.slice"), "Cancel keeps the reader's code");
  await page.getByRole("button", { name: "Copy to my editor" }).first().click();
  await page.getByRole("button", { name: "Replace", exact: true }).click();
  await page.locator(".monaco-editor .view-lines", { hasText: "return []" }).first().waitFor();
  await step("chunk-replaced", "Replace put step 2's code in the editor");

  await page.goto(`${base}/challenges/531-stopwatch`);
  await openSolution(page);
  await page.getByRole("button", { name: "Show all steps" }).click();
  await page.getByRole("heading", { name: /Step 4\. Fix reset/ }).waitFor();

  // the editor's own Preview panel is a tabpanel too, so scope to the walkthrough's
  const previews = page.getByRole("tabpanel").filter({ hasText: "Step 1." }).locator('iframe[title="Sandpack Preview"]');
  for (let i = 0; i < 60 && (await previews.count()) < 3; i++) await page.waitForTimeout(500);
  expect((await previews.count()) === 3, "each of the three code steps has a running preview");
  await previews.nth(2).scrollIntoViewIfNeeded();
  const frame = previews.nth(2).contentFrame();
  await frame.getByRole("button", { name: "Start", exact: true }).waitFor({ timeout: 120000 });
  await frame.getByRole("button", { name: "Start", exact: true }).click();
  await page.waitForTimeout(1500);
  const time = await frame.getByRole("button", { name: /^\d\d:\d\d:\d\d:\d\d\d$/ }).innerText();
  expect(time !== "00:00:00:000", `stopwatch ticks after Start (shows ${time})`);
  await frame.getByRole("button", { name: /^\d\d:\d\d:\d\d:\d\d\d$/ }).click();
  await frame.getByRole("button", { name: "Start", exact: true }).waitFor();
  await step("stopwatch-step-4", `final demo runs: started, ticked to ${time}, clicking the timer stopped it`);
};
