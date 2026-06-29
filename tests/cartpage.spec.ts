import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { ProductPage } from './pages/ProductPage';
import { CartPage } from './pages/CartPage';
import { BillingInformation } from './pages/BillingInformation';

test('Verify user can increase item quantity and subtotal updates correctly', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);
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

  // Ir al carritos
  await productPage.clickViewCart();

  // Capturar subtotal inicial
  const subtotalInicial = await cartPage.getSubtotal();

  // Aumentar cantidad 
  await page.waitForTimeout(5000);
  await cartPage.setQuantity(1);
  await page.waitForTimeout(5000);
  await cartPage.updateCart();
await page.waitForTimeout(5000);
  // Capturar subtotal nuevo
  const subtotalNuevo = await cartPage.getSubtotal();

  // Verificar que el subtotal cambió y es coherente
  expect(subtotalNuevo).toBeGreaterThan(subtotalInicial);
  expect(subtotalNuevo).toBe(subtotalInicial * 2);
});