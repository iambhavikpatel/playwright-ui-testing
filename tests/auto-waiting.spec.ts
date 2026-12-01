import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Dialog").click();
});

test("Finding Dialogue -- Auto Waiting", async ({ page }) => {
  const findFormText = await page.locator("nb-card", {
    hasText: "Open Dialog With Delay",
  });
  await page.getByText("Open with delay 3 seconds").click();

  const dialogContainer = page.locator("nb-dialog-container");
  //await dialogContainer.getByRole("button", { name: "Ok" }).click();

  //   const dialogHeaderText = await dialogContainer
  //     .locator("nb-card-header")
  //     .textContent(); // textcontent() will not wait for the element to be visible, it will return null if the element is not found

  const dialogHeaderText = await dialogContainer
    .locator("nb-card-header")
    .allTextContents(); // allTextContents() will wait for the element to be visible and return an array of text contents

  expect(dialogHeaderText).toEqual("Friendly reminder");
});

test("Alternative Waits", async ({ page }) => {
  const findFormText = await page.locator("nb-card", {
    hasText: "Open Dialog With Delay",
  });
  await page.getByText("Open with delay 3 seconds").click();

  const dialogContainer = page.locator("nb-dialog-container");

  // -- Wait for the element to be visible before getting the text content
  //await dialogContainer.waitFor();
  //await page.waitForSelector("nb-dialog-container");

  // -- Wait for API response
  // await page.waitForResponse('**/delay/3');

  // -- Wait for load state (NOT RECOMMENDED)
  await page.waitForLoadState("networkidle");

  // -- Hardcoded wait (NEVER EVER USE IT)
  await page.waitForTimeout(3500);

  const dialogHeaderText = await dialogContainer
    .locator("nb-card-hea der")
    .allTextContents(); // allTextContents() will wait for the element to be visible and return an array of text contents
  expect(dialogHeaderText).toContain("Friendly reminder");
});
