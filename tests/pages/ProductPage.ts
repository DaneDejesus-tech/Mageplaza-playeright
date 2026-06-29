
import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly productName: Locator;
  readonly addToCartButton: Locator;
    readonly viewCartButton: Locator;
    
  // readonly viewCartButton: Locator = this.page.getByRole('button', {
  //   name: 'View Cart',
  // });

  constructor(private page: Page) {
    this.productName = page.locator('//*[@id="content"]/div[2]/div/div[1]/div[1]/div[1]');
    this.addToCartButton = page.locator('#extension-fbt-add-cart-desktop');
    this.viewCartButton = page.locator('#check-out-now');
  }

  async goto() {
    await this.page.goto('https://www.mageplaza.com/magento-2-one-step-checkout-extension/');
  }

  async clickAddToCart() {
    await this.addToCartButton.click();
  }

  async clickViewCart() {
    await this.viewCartButton.click();
  }
}