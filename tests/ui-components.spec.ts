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
    await page.goto(
      "https://playground.bondaracademy.com/pages/tables/smart-table",
    );

    // Test case using Record at cursor from Testing feature of VS Code
    // await page.locator("tr:nth-child(3) > .ng2-smart-actions > ng2-st-tbody-edit-delete > .ng2-smart-action.ng2-smart-action-edit-edit").click();
    // await page.getByRole("cell", { name: "18" }).getByPlaceholder("Age").click();
    // await page.getByRole("cell", { name: "18" }).getByPlaceholder("Age").fill("35");
    // await page.locator(".ng2-smart-action.ng2-smart-action-edit-save").click();

    // 1 how to select row by any visible text
    const tableRowByEmail = page.getByRole("row", {
      name: "twitter@outlook.com",
    });
    await tableRowByEmail.locator(".nb-edit").click();
    await tableRowByEmail.getByPlaceholder("Age").fill("38");
    await tableRowByEmail.locator(".nb-checkmark").click();
    await expect(tableRowByEmail.locator("td").last()).toHaveText("38");

    // 2 get row by a specific column value
    const tableRowById = page
      .getByRole("row")
      .filter({ has: page.getByRole("cell").nth(1).getByText("10") });
    await tableRowById.locator(".nb-edit").click();
    await page
      .locator("tbody")
      .getByPlaceholder("E-mail")
      .fill("test@test.com");
    await page.locator("tbody").locator(".nb-checkmark").click();
    await expect(tableRowById.locator("td").nth(5)).toHaveText("test@test.com");

    // Loop through table rows

    const ages = ["20", "30", "40", "200"];

    for (let age of ages) {
      await page.getByPlaceholder("Age").fill(age);

      if (age == "200") {
        await expect(page.locator("tbody")).toContainText("No data found");
      } else {
        await expect(
          page.locator("tbody tr").first().locator("td").last(),
        ).toHaveText(age); // wait for the table and assert the first row has the correct age value
        // If there is API call to update the table, you may need to wait for the API response before asserting the table content.
        const allTableRows = await page.locator("tbody tr").all();
        for (let row of allTableRows) {
          await expect(row.locator("td").last()).toHaveText(age);
        }
      }
    }
  });

 test("Datepicker", async ({ page }) => {
  await page.goto("/pages/forms/datepicker");

  const calenderInputField = page.getByPlaceholder("Form Picker");
  await calenderInputField.click();

  // Build the expected value from today's month and year
  const today = new Date();
  const dayToSelect = "2";
  const expectedMonth = today.toLocaleString("en-US", { month: "short" });
  const expectedYear = today.getFullYear();
  const expectedDate = `${expectedMonth} ${dayToSelect}, ${expectedYear}`;

  // Use exact: true so "2" doesn't also match 12, 20-29
  await page
    .locator(".day-cell:not(.bounding-month)")
    .getByText(dayToSelect, { exact: true })
    .click();
  await expect(calenderInputField).toHaveValue(expectedDate);
});

  test("Datepicker 2", async ({ page }) => {
    await page.goto("/pages/forms/datepicker");

    const calenderInputField = page.getByPlaceholder("Form Picker");
    await calenderInputField.click();

    const date = new Date(); // Get the current date
    date.setDate(date.getDate() + 40);

    const expectedDay = date.getDate().toString();
    const expectedMonth = date.toLocaleString('En-US',{month:'short'})
    const expectedMonthLong = date.toLocaleString('En-US',{month:'long'})
    const expectedYear = date.getFullYear()
    const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`
    // Practice: Future date selection in the datepicker
    let currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`
    while(!currentMonthAndYear?.includes(expectedMonthAndYear)){
      await page.locator('.next-month').click()
      currentMonthAndYear = await page.locator('nb-calendar-view-mode').textContent()
    }
    await page.locator(".day-cell:not(.bounding-month)").getByText(expectedDay, { exact: true }).click();
    await expect(calenderInputField).toHaveValue(expectedDate);

  });

  test("Sliders", async ({ page }) => {
    await page.goto('/pages/iot-dashboard')
    await expect(page).toHaveURL(/iot-dashboard/)
    // Approach 1: Setting the attribute values
    const tempGauge = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
    await tempGauge.evaluate( element => {
      element.setAttribute('cx','232.630')
      element.setAttribute('cy','232.630')
    })

    await tempGauge.click()
    // Approach 2: Using mouse events to drag the slider
    const tempBox = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger')
    //await expect(tempBox).toBeVisible() // waits for it to render, fails clearly if hidden
    await tempBox.scrollIntoViewIfNeeded()

    const box = await tempBox.boundingBox()
    const x = box?.x + box?.width / 2
    const y = box?.y + box?.height / 2
    console.log({ x, y })
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x+100, y, { steps: 10 })
    await page.mouse.move(x+100, y+100, { steps: 10 })
    await page.mouse.up()

    await expect(tempBox).toContainText('30')
  });

  test("iFrames", async ({ page }) => { 
    await page.getByText("Modal & Overlays").click();
    await page.getByText("Dialog").click();

    const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]')

    await frameLocator.getByRole("button", { name: "Open Dialog with esc close" }).click();  

    // The dialog opens in the main page, not inside the iframe
    const dialogTitle = page.getByText("This is a title passed to the dialog component");
    await expect(dialogTitle).toBeVisible();

    // Bonus Check: check that Esc actually closes it, since the button promises that
    await page.keyboard.press("Escape");
    await expect(dialogTitle).toBeHidden();
  });


  test("Drag and Drop", async ({ page }) => { 
    await page.getByText("Extra Components").click();
    await page.getByText('Drag & Drop').click();
    // Option 1:
    await page.getByText('Clean my room').dragTo(page.locator('#drop-list'))
    
    // Option 2:
    await page.getByText('Get groceries').hover()
    await page.mouse.down()
    await page.locator('#drop-list').hover()
    await page.mouse.up()

    const dropList = page.locator("#drop-list");
    await expect(dropList).toContainText("Clean my room");
    await page.waitForTimeout(3000); // wait for 2 second to see the result
    await expect(dropList).toContainText("Get groceries");
  });   

});
