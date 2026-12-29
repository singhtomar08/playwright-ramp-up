import { test, expect } from "@playwright/test";
import { resolve } from "node:path";

const baseUrl = "https://the-internet.herokuapp.com";

test.beforeEach(async ({ page }) => {
  await page.goto(baseUrl);
});

test("Verify checkbox states", async ({ page }) => {
  const checkboxLink = page.getByRole("link", { name: "Checkboxes" });
  await checkboxLink.click();
  await expect(page).toHaveURL(`${baseUrl}/checkboxes`);

  const checkboxes = page.getByRole("checkbox");
  await expect(checkboxes).toHaveCount(2);

  const firstCheckbox = checkboxes.nth(0);
  const secondCheckbox = checkboxes.nth(1);

  await expect(firstCheckbox).not.toBeChecked();
  await expect(secondCheckbox).toBeChecked();

  await firstCheckbox.check();
  await secondCheckbox.uncheck();

  await expect(firstCheckbox).toBeChecked();
  await expect(secondCheckbox).not.toBeChecked();
});

test("Verify dropdown option selection", async ({ page }) => {
  const dropDownLink = page.getByRole("link", {
    name: "Dropdown",
    exact: true,
  });
  await dropDownLink.click();

  await expect(page).toHaveURL(`${baseUrl}/dropdown`);

  const dropdownMenu = page.locator("#dropdown");
  await expect(dropdownMenu).toBeVisible();

  await expect(dropdownMenu).toHaveValue("");

  await dropdownMenu.selectOption("1");
  await expect(dropdownMenu).toHaveValue("1");

  await dropdownMenu.selectOption("2");
  await expect(dropdownMenu).toHaveValue("2");
});

test("Verify file upload", async ({ page }) => {
  const uploadFileLink = page.getByRole("link", { name: "File Upload" });
  await uploadFileLink.click();

  await expect(page).toHaveURL(`${baseUrl}/upload`);

  const fileUploadButton = page.getByRole("button", { name: "file" });
  await expect(fileUploadButton).toBeVisible();

  const submitButton = page.getByRole("button", { name: "Upload" });
  await expect(submitButton).toBeVisible();

  await fileUploadButton.setInputFiles(resolve(__dirname, "sample-upload.txt"));
  await submitButton.click();

  const messageHeader = page.getByRole("heading", { name: "File Uploaded!" });
  await expect(messageHeader).toBeVisible();

  const uploadedFileLabel = page.getByText("sample-upload.txt");
  await expect(uploadedFileLabel).toBeVisible();
});

test("Verify dynamic loading page 1", async ({ page }) => {
  const dynamicLoadingLink = page.getByRole("link", {
    name: "Dynamic Loading",
  });
  await dynamicLoadingLink.click();
  await expect(page).toHaveURL(`${baseUrl}/dynamic_loading`);

  const exampleOneLink = page.getByRole("link", {
    name: "Example 1: Element on page that is hidden",
  });
  await exampleOneLink.click();
  await expect(page).toHaveURL(`${baseUrl}/dynamic_loading/1`);

  const startButton = page.getByRole("button", { name: "Start" });
  await expect(startButton).toBeVisible();

  await startButton.click();

  const helloWorldHeading = page.getByRole("heading", { name: "Hello World!" });
  await expect(helloWorldHeading).toBeVisible({ timeout: 10000 });
});

test("Verify dynamic loading page 2", async ({ page }) => {
  const dynamicLoadingLink = page.getByRole("link", {
    name: "Dynamic Loading",
  });
  await dynamicLoadingLink.click();
  await expect(page).toHaveURL(`${baseUrl}/dynamic_loading`);

  const exampleTwoLink = page.getByRole("link", {
    name: "Example 2: Element rendered after the fact",
  });
  await exampleTwoLink.click();
  await expect(page).toHaveURL(`${baseUrl}/dynamic_loading/2`);

  const startButton = page.getByRole("button", { name: "Start" });
  await expect(startButton).toBeVisible();

  await startButton.click();

  const helloWorldHeading = page.getByRole("heading", { name: "Hello World!" });
  await expect(helloWorldHeading).toBeVisible({ timeout: 10000 });
});
