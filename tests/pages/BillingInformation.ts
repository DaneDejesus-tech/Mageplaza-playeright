import { Page, Locator } from '@playwright/test';

export class BillingInformation {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly streetaddress: Locator;
  readonly city: Locator;
  readonly company: Locator;
  readonly taxNumber: Locator;
  readonly placeorderButton: Locator;
  readonly addNewButton: Locator;
  readonly country: Locator;
  readonly errorMessages: Locator; 

  constructor(private page: Page) {
    this.firstName = page.getByRole('textbox', { name: 'First Name' });
    this.lastName = page.getByRole('textbox', { name: 'Last Name' });
    this.streetaddress = page.getByRole('textbox', {
      name: 'Street Address: Line',
    });
    this.city = page.locator('input[name="city"]');
    this.company = page.locator('input[name="company"]');
    this.taxNumber = page.locator('input[name="vat_id"]').first();
    this.country = page.locator('select[name="country_id"]');
    this.addNewButton = this.page.getByText('Add new');
    this.placeorderButton = page.getByRole('button', {
      name: 'Place Order',
    });

    
    this.errorMessages = page.locator('.mage-error, .field-error');
  }

  async goto() {
    await this.page.goto(
      'https://dashboard.mageplaza.com/onestepcheckout/index/index/'
    );
  }

  async fillForm(
    firstName: string,
    lastName: string,
    streetaddress: string,
    city: string,
    country: string,
    taxNumber: string,
    company: string
  ) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.streetaddress.fill(streetaddress);
    await this.city.fill(city);
    await this.company.fill(company);
    await this.taxNumber.fill(taxNumber);
    await this.country.selectOption({ label: country });
  }

  async clickPlaceOrder() {
    await this.placeorderButton.click();
  }

  
  async isFieldInvalid(field: Locator): Promise<boolean> {
    const ariaInvalid = await field.getAttribute('aria-invalid');
    const classAttr = await field.getAttribute('class');
    return ariaInvalid === 'true' || (classAttr?.includes('mage-error') ?? false);
  }
}