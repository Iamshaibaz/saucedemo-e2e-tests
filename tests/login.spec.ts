import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('valid login navigates to inventory and shows Products', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    //await page.pause();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
  });

  test('invalid credentials show an error', async () => {
    await loginPage.login('wrong_user', 'wrong_pass');
    //await page.pause();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText(
      'Username and password do not match'
    );
  });

  test('locked_out_user shows a locked out error', async () => {
    await loginPage.login('locked_out_user', 'secret_sauce');
    //await page.pause();
    await expect(loginPage.errorMessage).toContainText('locked out');
  });
});