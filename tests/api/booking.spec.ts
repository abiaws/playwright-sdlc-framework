import { test, expect } from '@playwright/test';

test('sorts products by price low to high', async ({ page }) => {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  const prices = await page
    .locator('[data-test="inventory-item-price"]')
    .allTextContents();
  const numericPrices = prices.map((price) => Number(price.replace('$', '')));

  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
});
