// Open a challenge's Solution tab, step through the walkthrough, and see its Sandpack demos run:
// tests for a JavaScript challenge, a live preview for a React one.
// The tab ignores clicks until the page hydrates, so click until the panel shows.
async function openSolution(page) {
  const tab = page.getByRole("tab", { name: "Solution" });
  for (let i = 0; i < 20 && (await tab.getAttribute("aria-selected")) !== "true"; i++) {
    await tab.click();
    await page.waitForTimeout(500);
  }
}

module.exports = async ({ page, base, step, expect }) => {
  await page.goto(`${base}/challenges/86-chunk`);
  await page.getByRole("heading", { name: "#86 Chunk" }).waitFor();
  await openSolution(page);
  await page.getByRole("heading", { name: /Step 1\. Reject bad input first/ }).waitFor();
  await page.getByText(/3 passed/).first().waitFor({ timeout: 90000 });
  await step("chunk-step-1", "step 1 demo runs the challenge's own tests: 3 pass, 3 fail");
  expect(!(await page.getByRole("heading", { name: /Step 2\./ }).count()), "step 2 is hidden until asked for");

  await page.getByRole("button", { name: /^Next: Walk the array/ }).click();
  await page.getByRole("heading", { name: /Step 2\. Walk the array/ }).waitFor();
  await page.getByText(/6 passed/).first().waitFor({ timeout: 90000 });
  await page.getByRole("heading", { name: /Step 2\./ }).scrollIntoViewIfNeeded();
  await step("chunk-step-2", "step 2 revealed; its demo passes all 6 tests");

  await page.goto(`${base}/challenges/531-stopwatch`);
  await openSolution(page);
  await page.getByRole("button", { name: "Show all steps" }).click();
  await page.getByRole("heading", { name: /Step 3\. Fix reset/ }).waitFor();
  await page.getByRole("heading", { name: /Step 3\./ }).scrollIntoViewIfNeeded();

  // each step has a demo, and a demo creates its preview only once scrolled into view
  await page.getByText("on a component that is gone").scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 600);
  const previews = page.getByRole("tabpanel").filter({ hasText: "Step 1." }).locator('iframe[title="Sandpack Preview"]');
  for (let i = 0; i < 60 && (await previews.count()) < 3; i++) await page.waitForTimeout(500);
  expect((await previews.count()) === 3, "each of the three steps has a running preview");
  await previews.nth(2).scrollIntoViewIfNeeded();
  const frame = previews.nth(2).contentFrame();
  await frame.getByRole("button", { name: "Start", exact: true }).waitFor({ timeout: 120000 });
  await frame.getByRole("button", { name: "Start", exact: true }).click();
  await page.waitForTimeout(1500);
  const time = await frame.getByRole("button", { name: /^\d\d:\d\d:\d\d:\d\d\d$/ }).innerText();
  expect(time !== "00:00:00:000", `stopwatch ticks after Start (shows ${time})`);
  await frame.getByRole("button", { name: /^\d\d:\d\d:\d\d:\d\d\d$/ }).click();
  await frame.getByRole("button", { name: "Start", exact: true }).waitFor();
  await step("stopwatch-step-3", `final demo runs: started, ticked to ${time}, clicking the timer stopped it`);
};
