import { test, expect } from '../fixtures/fixtures';

test('opens inventory directly without UI login', async ({ inventoryPage, page }) => {
  // No login steps: the session comes from storageState
  await expect(page).toHaveURL(/inventory\.html/);
  //await page.pause();
  await expect(inventoryPage.title).toBeVisible();
});