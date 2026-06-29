import { test, expect } from '@playwright/test';
import { ProductPage } from './pages/ProductPage';
import { LoginPage} from './pages/LoginPage';
import { BillingInformation } from './pages/BillingInformation';

test('Verify user can complete checkout with valid billing information', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
   const billingInformation = new BillingInformation(page);

 

  // Login
  await loginPage.goto();

  await loginPage.fillForm(
    'danaedejesus0528@gmail.com',
    'R0sario1128.'
  );

  await loginPage.clickLogin();

  // Ir a la página del producto
  await productPage.goto();

  // Agregar al carrito
  await productPage.clickAddToCart();

  // Ir al carrito
  await productPage.clickViewCart();

  // Ir al carrito
  await billingInformation.addNewButton.click();

  await billingInformation.fillForm(
    'WUAJAJAJAJ',
    'Test',
    'Brodways',
    `new york`,
    'Optimun Partners',
    '1234',
    'united states'
    
  );

  });

