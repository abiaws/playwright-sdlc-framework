import { expect, test } from "@playwright/test";
import { LoginPage } from "../../src/pages/login.page";

test("standard user completes a product checkout", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto("/");
  await loginPage.login(
    process.env.SAUCEDEMO_USERNAME ?? "standard_user",
    process.env.SAUCEDEMO_PASSWORD ?? "secret_sauce",
  );

  await expect(page).toHaveURL(/inventory\.html$/);
  await page.getByTestId("add-to-cart-sauce-labs-backpack").click();
  await page.getByTestId("shopping-cart-link").click();
  await expect(page.getByTestId("inventory-item-name")).toHaveText(
    "Sauce Labs Backpack",
  );
  await page.getByTestId("checkout").click();

  await page.getByTestId("firstName").fill("Playwright");
  await page.getByTestId("lastName").fill("Test");
  await page.getByTestId("postalCode").fill("10001");
  await page.getByTestId("continue").click();

  await expect(page.getByTestId("inventory-item-name")).toHaveText(
    "Sauce Labs Backpack",
  );
  await expect(page.getByTestId("subtotal-label")).toHaveText(
    "Item total: $29.99",
  );
  await page.getByTestId("finish").click();
  await expect(page.getByTestId("complete-header")).toHaveText(
    "Thank you for your order!",
  );
});
