import { test, expect } from '@playwright/test';
import { BillingInformation } from './pages/BillingInformation';

test('Verify user can complete checkout with valid billing information', async ({ page }) => {
  const billingInformation = new BillingInformation(page);
  await billingInformation.goto();
  await billingInformation.fillForm(
    'WUAJAJAJAJ',
    'Test',
    'Brodways',
    `new york`,
    'united states',
    'Optimun Partners',
    '1234'
  );
  await billingInformation.clickPlaceOrder();
  //await expect(page).toHaveURL(/account/);
  console.log(await page.url());
  await page.waitForTimeout(5000);
});

test('Verify system prevents checkout when all required billing fields are empty', async ({ page }) => {
  const billingInformation = new BillingInformation(page);

  await billingInformation.goto();

  const urlAntesDeSubmit = page.url();

  // Intentar colocar la orden sin llenar nada
  await billingInformation.clickPlaceOrder();

  // Pausa para que veas qué pasa visualmente (igual que tu otro test)
  await page.waitForTimeout(3000);

  // Verificar que NO avanzó de página (sigue en checkout)
  expect(page.url()).toBe(urlAntesDeSubmit);

  console.log(await page.url());
});
