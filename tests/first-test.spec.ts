import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
  await page.getByText("Forms").click();
  await page.getByText("Form Layouts").click();
});

test("Locator Syntax Rules", async ({ page }) => {
  // find by Tag
  page.locator("input");

  // find by ID
  page.locator("#inputEmail1");

  // find by Class value
  page.locator(".shape-rectangle");

  // find by Attribute
  page.locator('[placeholder="Email"]');

  // find by full class value
  page.locator(
    '[class="input-full-width size-medium status-basic shape-rectangle nb-transition"]',
  );

  // find by several selectors
  page.locator('input[placeholder="Email"].shape-rectangle');

  // find by Xpath (NOT RECOMMENDED)
  page.locator('//*[@id="inputEmail1"]');

  // find by partial text match
  page.locator(':text("Using")');

  // find by excact text match
  page.locator(':text-is("Using the Grid")');
});

test("User-visible locators", async ({ page }) => {
  await page.getByRole("button", { name: "Sign in" }).first().click();
  await page
    .getByRole("textbox", { name: "Email" })
    .first()
    .fill("test@example.com");

  await page.getByLabel("Email").first().fill("test@test.com");

  await page.getByPlaceholder("Jane Doe").fill("Bhavik Patel");

  await page.getByText("Submit").first().click();

  await page.getByTestId("inputEmail1").fill("test@test.com");

  await page.getByTitle("IoT Dashboard").click();
});

test("Locating child elements", async ({ page }) => {
  await page
    .locator("nb-card")
    .locator("nb-radio-group")
    .locator(':text-is("Option 1")')
    .click();
  await page.locator('nb-card nb-radio-group :text-is("Option 2")').click();
});

test("Locating parent elements", async ({ page }) => {
  await page
    .locator("nb-card", { hasText: "Using the Grid" })
    .getByRole("button")
    .click();
  await page
    .locator("nb-card", { has: page.locator("#inputEmail1") })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card")
    .filter({ hasText: "Using the Grid" })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card", { has: page.locator("#inputEmail3") })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card")
    .filter({ has: page.locator("nb-checkbox") })
    .filter({ hasText: "Sign in" })
    .getByLabel("Email")
    .fill("test@test.com");

  await page
    .getByText("Using the Grid")
    .locator("..")
    .getByRole("button")
    .click();
});

test("Reusing locators", async ({ page }) => {
  const basicFormSection = page.locator("nb-card", { hasText: "Basic form" });
  const emailInputField = basicFormSection.getByLabel("Email");

  await emailInputField.fill("test@test.com");
  await basicFormSection.getByLabel("Password").fill("playwright");
  await basicFormSection.locator("nb-checkbox").click();
  await basicFormSection.getByRole("button").click();

  await expect(emailInputField).toHaveValue("test@test.com");
});

test("Exctracting values", async ({ page }) => {
  //extracting text
  const basicFormSection = page.locator("nb-card", { hasText: "Basic form" });
  const submitBottonText = await basicFormSection
    .getByRole("button")
    .textContent();
  console.log(submitBottonText);
  expect(submitBottonText).toEqual("Submit");

  //exctract multiple text values
  const allRadioButtonValues = await page.locator("nb-radio").allTextContents();
  //console.log(allRadioButtonValues)
  expect(allRadioButtonValues).toContain("Option 1");

  //exctract input field values
  const emailField = basicFormSection.getByRole("textbox", { name: "Email" });
  await emailField.fill("test@test.com");
  const emailFieldValue = await emailField.inputValue();
  console.log(emailFieldValue);
  expect(emailFieldValue).toEqual("test@test.com");

  //exctract attribute values
  const emailPlaceholder = await emailField.getAttribute("placeholder");
  console.log(emailPlaceholder);
});

test("Assertions", async ({ page }) => {
  const basicFormSectionButton = page
    .locator("nb-card", { hasText: "Basic form" })
    .getByRole("button");
  //console.log(basicFormSectionButton);
  //Generic assertion
  const value = 5;
  expect(value).toEqual(5);

  const submitBottonText = await basicFormSectionButton.textContent();
  expect(submitBottonText).toEqual("Submit");
  ///console.log(submitBottonText);

  //Locator assertion
  await expect(basicFormSectionButton).toHaveText("Submit");

  //Soft assertion
  await expect.soft(basicFormSectionButton).toHaveText("Submit");
  await basicFormSectionButton.click();
});
