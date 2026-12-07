import { test as base } from '@playwright/test';
import { InventoryPage } from '../pages/InventoryPage';

export interface TestUser {
  username: string;
  password: string;
}

type TestFixtures = {
  inventoryPage: InventoryPage;
};

type WorkerFixtures = {
  testUser: TestUser;
};

export const test = base.extend<TestFixtures, WorkerFixtures>({
  // Worker scope: created once per worker process, shared by its tests
  testUser: [
    async ({}, use) => {
      await use({ username: 'standard_user', password: 'secret_sauce' });
    },
    { scope: 'worker' },
  ],

  // Test scope: a fresh, already-authenticated inventory page per test
  inventoryPage: async ({ page }, use) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.goto();
    await use(inventoryPage);
  },
});

export { expect } from '@playwright/test';