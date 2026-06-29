import { Page, Locator } from '@playwright/test';


//POM with fixtures 

//Create a class and declare all the elements that im going to use  in the test.
export class RegisterPage {
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly taxNumber: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly confirmPassword: Locator;
  readonly createAccountButton: Locator;


  //Create a constructor and initialize all the elements that im going to use in the test.
  constructor(private page: Page) {

    //here we are conecting all the elements with the locators.
    this.firstName = page.locator('#firstname');
    this.lastName = page.locator('#lastname');
    this.taxNumber = page.locator('#taxvat');
    this.email = page.locator('#email_address');
    this.password = page.locator('#password');
    this.confirmPassword = page.locator('#password-confirmation');

    //here we are conecting the button with the locator. ann look for a botton that says "Create an Account".
    this.createAccountButton = page.getByRole('button', {
      name: 'Create an Account',
    });
  }

  //open the page and go to the url of the register page.
  async goto() {
    await this.page.goto(
      'https://dashboard.mageplaza.com/customer/account/create/'
    );
  }

  //here we are reciving the data that we are going to use.
  async fillForm(
    firstName: string,
    lastName: string,
    taxNumber: string,
    email: string,
    password: string,
    confirmPassword: string
  ) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.taxNumber.fill(taxNumber);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.confirmPassword.fill(confirmPassword);
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }
}