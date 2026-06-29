import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly plusQtyButton: Locator;
  readonly quantityInput: Locator;
  readonly subtotalText: Locator;

  constructor(page: Page) {
    this.page = page;

    // 👇 AJUSTAR estos selectores según tu HTML real
    this.plusQtyButton = page.locator('button.action-show.plus[title="Plus"]');

    this.quantityInput = page.locator('input[name="item_qty"]');
    this.subtotalText = page.locator('span.price[data-th="Cart Subtotal"]');
  
  }

  async getQuantity(): Promise<string> {
    return await this.plusQtyButton.inputValue();
  }

  async setQuantity(value: number): Promise<void> {
    await this.plusQtyButton.click();
  }

  async updateCart(): Promise<void> {
    // Solo si tu carrito requiere clic explícito para recalcular
    if (await this.quantityInput.isVisible()) {
      await this.quantityInput.fill('2');
    }
  }

  async getSubtotal(): Promise<number> {
    const text = await this.subtotalText.textContent();
    if (!text) {
      throw new Error('No se pudo leer el texto del subtotal');
    }
    return parseFloat(text.replace(/[^0-9.]/g, ''));
  }
}