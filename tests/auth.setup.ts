import path from 'path';
import { test as setup, expect } from '../fixtures/fixtures';
import { LoginPage } from '../pages/LoginPage';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page, testUser }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(testUser.username, testUser.password);

  // Wait until login has really finished before saving state
  await expect(page).toHaveURL(/inventory\.html/);

  await page.context().storageState({ path: authFile });
});