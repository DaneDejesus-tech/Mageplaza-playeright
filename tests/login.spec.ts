import { test, expect } from '@playwright/test';
import { LoginPage} from './pages/LoginPage';

test('Verify user can login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await loginPage.fillForm(
    'danaedejesus0528@gmail.com',
    'R0sario1128.'
  );

  await loginPage.clickLogin();


   await loginPage.userIcon.waitFor({ state: 'visible' });
  //Click on the user icon to verify that the user is logged in
    await loginPage.clickUserIcon();

  //await expect(page).toHaveURL(/account/);
  console.log(await page.url());
});

test('Verify user can not login with invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();


  await loginPage.fillForm(
    'danaedejesus0528@gmail.com',
    'InvalidPassword123!'
  );

  await loginPage.clickLogin();

   //Click on the user icon to verify that the user is logged in
    await loginPage.clickUserIcon();

  //await expect(page).toHaveURL(/account/);
  console.log(await page.url());
});

