import { test, expect, type Page } from "@playwright/test";

const todos = [
  "Item number 1 in the todo list!!!",
  "Item number 2 in the todo list!!!",
];

const updatedTodoItem = "Updated Item in the todo list";

async function addTodos(page: Page, todos: string[]): Promise<void> {
  const newTodoInput = page.getByPlaceholder("What needs to be done?");

  for (const todo of todos) {
    await newTodoInput.fill(todo);
    await newTodoInput.press("Enter");
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");
});

test("Add two todos in order", async ({ page }) => {
  await addTodos(page, todos);

  const todoCounter = page.getByTestId("todo-count");

  await expect(page.getByTestId("todo-title")).toHaveText(todos);
  await expect(todoCounter).toHaveText("2 items left");
});

test("Mark one todo as complete, leaves the other one as active", async ({
  page,
}) => {
  await addTodos(page, todos);

  const todoCounter = page.getByTestId("todo-count");
  await expect(todoCounter).toHaveText("2 items left");

  const todoRows = page.getByTestId("todo-item");
  const firstRow = todoRows.nth(0);
  const secondRow = todoRows.nth(1);
  const firstTodoCheckbox = firstRow.getByRole("checkbox");
  const secondCheckbox = secondRow.getByRole("checkbox");

  await firstTodoCheckbox.check();

  // Soft: these check separate effects of completing a todo, so report every failure in one run.
  await expect.soft(firstRow).toContainClass("completed");
  await expect.soft(firstTodoCheckbox).toBeChecked();
  await expect.soft(secondRow).not.toContainClass("completed");
  await expect.soft(secondCheckbox).not.toBeChecked();
  await expect.soft(todoCounter).toHaveText("1 item left");
});

test("Deleting a todo from the list, shows only the remaining one", async ({
  page,
}) => {
  await addTodos(page, todos);

  const todoCounter = page.getByTestId("todo-count");
  await expect(todoCounter).toHaveText("2 items left");

  const todoRows = page.getByTestId("todo-item");
  const firstRow = todoRows.nth(0);

  const deleteButton = firstRow.locator(".destroy");
  await firstRow.hover();
  await deleteButton.click();

  await expect(page.getByTestId("todo-title")).toHaveText([todos[1]]);
  await expect(todoCounter).toHaveText("1 item left");
});

test("Clicking on active and completed filters shows the correct todo", async ({
  page,
}) => {
  await addTodos(page, todos);

  const todoRows = page.getByTestId("todo-item");
  const firstRow = todoRows.nth(0);
  const firstTodoCheckbox = firstRow.getByRole("checkbox");

  await firstTodoCheckbox.check();

  const activeFilterLink = page.getByRole("link", { name: "Active" });
  const completedFilterLink = page.getByRole("link", { name: "Completed" });
  const allFilterLink = page.getByRole("link", { name: "All" });

  await activeFilterLink.click();
  await expect(page.getByTestId("todo-title")).toHaveText([todos[1]]);

  await completedFilterLink.click();
  await expect(page.getByTestId("todo-title")).toHaveText([todos[0]]);

  await allFilterLink.click();
  await expect(page.getByTestId("todo-title")).toHaveText(todos);
});

test("Edit a todo item in the list", async ({ page }) => {
  await addTodos(page, todos);

  const firstRow = page.getByTestId("todo-item").nth(0);

  const firstRowText = firstRow.getByTestId("todo-title");
  await firstRowText.dblclick();
  const firstRowTextBox = firstRow.locator(".edit");

  await firstRowTextBox.fill(updatedTodoItem);
  await firstRowTextBox.press("Enter");

  await expect(page.getByTestId("todo-title")).toHaveText([
    updatedTodoItem,
    todos[1],
  ]);
});
