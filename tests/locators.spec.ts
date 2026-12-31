import { test, expect, type Page } from "@playwright/test";

test.use({ testIdAttribute: "data-test" });

const userCreds = {
  username: "standard_user",
  password: "secret_sauce",
};

async function login(user: typeof userCreds, page: Page): Promise<void> {
  const userNameInput = page.getByPlaceholder("Username");
  const passwordInput = page.getByPlaceholder("Password");
  const loginButton = page.getByRole("button", { name: "Login" });

  await userNameInput.fill(user.username);
  await passwordInput.fill(user.password);
  await loginButton.click();
}

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
});

test("Login to the sauce demo page", async ({ page }) => {
  const userNameInput = page.getByPlaceholder("Username");
  await expect(userNameInput).toBeVisible();
  const passwordInput = page.getByPlaceholder("Password");
  await expect(passwordInput).toBeVisible();
  const loginButton = page.getByRole("button", { name: "Login" });
  await expect(loginButton).toBeVisible();

  await login(userCreds, page);
  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");


  const productsTitle = page.getByTestId("title");
  await expect(productsTitle).toHaveText("Products");
});

test("Add backpack to cart and locate the elements", async ({ page }) => {
  await login(userCreds, page);

  const productsTitle = page.getByTestId("title");
  await expect(productsTitle).toHaveText("Products");

  const sortDropdown = page.getByTestId("product-sort-container");
  await expect(sortDropdown).toHaveValue("az");

  const menuButton = page.getByRole("button", { name: "Open Menu" });
  await expect(menuButton).toBeVisible();

  const cartLink = page.getByTestId("shopping-cart-link");
  await expect(cartLink).toBeVisible();

  const productCards = page.getByTestId("inventory-item-description");
  await expect(productCards).toHaveCount(6);

  const backpackCard = productCards.filter({ hasText: "Sauce Labs Backpack" });
  await expect(backpackCard).toHaveCount(1);

  const backpackAddToCart = backpackCard.getByRole("button", {
    name: "Add to cart",
  });
  await expect(backpackAddToCart).toBeVisible();

  await backpackAddToCart.click();

  const backpackRemoveButton = backpackCard.getByRole("button", {
    name: "Remove",
  });
  await expect(backpackRemoveButton).toBeVisible();
  const cartBadge = cartLink.getByTestId("shopping-cart-badge");
  await expect(cartBadge).toHaveText("1");
});

test("Check the inventory item price, continue shopping and checkout buttons", async ({
  page,
}) => {
  await login(userCreds, page);

  const productCards = page.getByTestId("inventory-item-description");
  const backpackCard = productCards.filter({ hasText: "Sauce Labs Backpack" });
  const backpackAddToCart = backpackCard.getByRole("button", {
    name: "Add to cart",
  });
  await backpackAddToCart.click();
  const cartLink = page.getByTestId("shopping-cart-link");
  await cartLink.click();
  await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");

  const cartItems = page.getByTestId("inventory-item");
  await expect(cartItems).toHaveCount(1);

  const cartItemName = cartItems.getByTestId("inventory-item-name");
  await expect(cartItemName).toHaveText(["Sauce Labs Backpack"]);

  const backpackRow = cartItems.filter({ hasText: "Sauce Labs Backpack" });
  const itemPrice = backpackRow.getByTestId("inventory-item-price");
  await expect(itemPrice).toHaveText("$29.99");

  const continueShoppingButton = page.getByRole("button", {
    name: "Continue Shopping",
  });
  await expect(continueShoppingButton).toBeVisible();

  const checkoutButton = page.getByRole("button", { name: "Checkout" });
  await expect(checkoutButton).toBeVisible();
});
