import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
});

test.describe("UI Components", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
  });

  test("Input Fields", async ({ page }) => {
    const usingTheGridEmailInput = page
      .locator("nb-card", { hasText: "Using the Grid" })
      .getByRole("textbox", { name: "Email" });
    await usingTheGridEmailInput.fill("test@test.com");
    await usingTheGridEmailInput.clear();
    await usingTheGridEmailInput.pressSequentially("Test2@test.com", {
      delay: 500,
    });

    // extract the value
    const inputValue = await usingTheGridEmailInput.inputValue();
    console.log(inputValue);

    //assertions
    await expect(usingTheGridEmailInput).toHaveValue("Test2@test.com");
  });

  test("Radio Buttons", async ({ page }) => {
    const usingTheGridForm = page.locator("nb-card", {
      hasText: "Using the Grid",
    });
    // force makes tests flaky, but sometimes it is needed to use force when the element is not visible or covered by another element

    await usingTheGridForm.getByLabel("Option 1").check({ force: true });
    await usingTheGridForm
      .getByRole("radio", { name: "Option 2" })
      .check({ force: true });
    const radioStatus = await usingTheGridForm
      .getByRole("radio", { name: "Option 2" })
      .isChecked();
    expect(radioStatus).toBeTruthy();

    await expect(
      usingTheGridForm.getByRole("radio", { name: "Option 2" }),
    ).toBeChecked();
    await expect(
      usingTheGridForm.getByRole("radio", { name: "Option 1" }),
    ).not.toBeChecked();
  });

  test("Checkboxes", async ({ page }) => {
    await page.goto(
      "https://playground.bondaracademy.com/pages/modal-overlays/toastr",
    );

    //await page.getByText('Toaster configuration')
    await page
      .getByRole("checkbox", { name: "Hide on click" })
      .check({ force: true }); //checks the status of the checkbox
    await page
      .getByRole("checkbox", { name: "Hide on click" })
      .uncheck({ force: true });
    const allBoxes = page.getByRole("checkbox");
    for (const box of await allBoxes.all()) {
      await box.uncheck({ force: true });
      await expect(box).not.toBeChecked();
    }
  });

  test("Lists and Drop-downs", async ({ page }) => {
    await page.goto(
      "https://playground.bondaracademy.com/pages/modal-overlays/toastr",
    );
    //Standard Dropbowm
    await page
      .locator(".form-group", { hasText: "Toast type:" })
      .getByRole("combobox")
      .selectOption("info");

    //validate status of combobox
    await expect(page.getByRole("combobox")).toHaveValue("info");

    //customer drop-down
    await page
      .locator(".form-group", { hasText: "Position:" })
      .locator("nb-select")
      .click();

    //option 1
    // await page.getByRole('list').getByText('bottom-end').click()
    //option 2
    await page.locator("nb-option", { hasText: "bottom-end" }).click();
    await expect(
      page
        .locator(".form-group", { hasText: "Position:" })
        .locator("nb-select"),
    ).toHaveText("bottom-end");

    //looping through the list
    const positionDropDownField = page
      .locator(".form-group", { hasText: "Position:" })
      .locator("nb-select");
    await positionDropDownField.click();
    const allListValues = await page.locator("nb-option").allTextContents();
    console.log(allListValues);
    for (const listValue of allListValues) {
      await page.locator("nb-option", { hasText: listValue }).click();
      await expect(positionDropDownField).toHaveText(listValue);
      await positionDropDownField.click();
    }
  });

  test("Tooltips", async ({ page }) => {
    await page.goto(
      "https://playground.bondaracademy.com/pages/modal-overlays/tooltip",
    );

    await page.getByRole("button", { name: "Top" }).hover();
    await expect(page.getByRole("tooltip")).toHaveText("This is a tooltip");
  });

  test("Dialogue Boxes", async ({ page }) => {
    await page.goto(
      "https://playground.bondaracademy.com/pages/tables/smart-table",
    );

    page.on("dialog", (dialog) => {
      expect(dialog.message()).toEqual("Are you sure you want to delete?");
      dialog.accept();
    });

    await page
      .locator("tr", { hasText: "mdo@gmail.com" })
      .locator(".nb-trash")
      .click();
    await expect(
      page.locator("tr", { hasText: "mdo@gmail.com" }),
    ).not.toBeVisible();
  });

  test("Web Tables", async ({ page }) => {
    await page.goto("https://playground.bondaracademy.com/pages/tables/smart-table");

    // Test case using Record at cursor from Testing feature of VS Code
    // await page.locator("tr:nth-child(3) > .ng2-smart-actions > ng2-st-tbody-edit-delete > .ng2-smart-action.ng2-smart-action-edit-edit").click();
    // await page.getByRole("cell", { name: "18" }).getByPlaceholder("Age").click();
    // await page.getByRole("cell", { name: "18" }).getByPlaceholder("Age").fill("35");
    // await page.locator(".ng2-smart-action.ng2-smart-action-edit-save").click();

    // 1 how to select row by any visible text
    const tableRowByEmail = page.getByRole('row', { name: 'twitter@outlook.com' })
    await tableRowByEmail.locator('.nb-edit').click()
    await tableRowByEmail.getByPlaceholder('Age').fill('38')
    await tableRowByEmail.locator('.nb-checkmark').click()
    await expect(tableRowByEmail.locator('td').last()).toHaveText('38')



    // 2 get row by a specific column value
    const tableRowById = page.getByRole('row').filter({has: page.getByRole('cell').nth(1).getByText('10')})
    await tableRowById.locator('.nb-edit').click()
    await page.locator('tbody').getByPlaceholder('E-mail').fill('test@test.com')
    await page.locator('tbody').locator('.nb-checkmark').click()
    await expect(tableRowById.locator('td').nth(5)).toHaveText('test@test.com')

  });
});
