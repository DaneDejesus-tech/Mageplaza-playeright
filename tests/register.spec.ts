import { test, expect } from '@playwright/test';
import { RegisterPage } from './pages/RegisterPage';

test('Verify user can register with valid data', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.goto();

  await registerPage.fillForm(
    'Danae',
    'Test',
    '12345',
    `danae${Date.now()}@test.com`,
    'Password123!',
    'Password123!'
  );

  await registerPage.clickCreateAccount();

  //await expect(page).toHaveURL(/account/);
  console.log(await page.url());
await page.waitForTimeout(5000);
});

test('Verify system prevents registration with invalid email', async ({ page }) => {
    const registerPage = new RegisterPage(page);

  await registerPage.goto();

  await registerPage.fillForm(
    'Danae',
    'Test',
    '12345',
    `danae${Date.now()}`,
    'Password123!',
    'Password123!'
  );

  await registerPage.clickCreateAccount();

  //VERIFICAR SI HAY UN INVALID MESSAGE

  //await expect(page).toHaveURL(/account/);
  console.log(await page.url());
await page.waitForTimeout(5000);
});