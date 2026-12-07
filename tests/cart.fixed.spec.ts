import { test, expect } from '../fixtures/fixtures';

test.describe('Cart', () => {
  test('adding one item shows badge count 1', async ({ inventoryPage, page }) => {
    // Already logged in and on /inventory.html via fixture + storageState
    await expect(inventoryPage.title).toBeVisible();

    await page
      .getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
  });

  test('added item appears in the cart', async ({ inventoryPage, page }) => {
    await expect(inventoryPage.title).toBeVisible();

    await page
      .getByTestId('inventory-item')
      .filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' })
      .click();

    await page.getByTestId('shopping-cart-link').click();

    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);
  });
});