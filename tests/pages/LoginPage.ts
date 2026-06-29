import { Page, Locator } from '@playwright/test';


//POM with fixtures 

//Create a class and declare all the elements that im going to use  in the test.
export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
readonly loginButton: Locator;
   readonly userIcon: Locator;


  //Create a constructor and initialize all the elements that im going to use in the test.
  constructor(private page: Page) {

    //here we are conecting all the elements with the locators.
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.loginButton = page.getByRole('button', {
      name: 'Sign In',
    });
this.userIcon = page.locator('#userIcon');
    //here we are conecting the button with the locator. ann look for a botton that says "Create an Account".
    }

  //open the page and go to the url of the register page.
  async goto() {
    await this.page.goto(
      'https://dashboard.mageplaza.com/customer/account/login/'
    );
  }

  async login(email: string, password: string) {
  await this.goto();
  await this.fillForm(email, password);
  await this.clickLogin();
}
  //here we are reciving the data that we are going to use.
 async fillForm(email: string, password: string) {
  await this.email.fill(email);
  await this.password.fill(password);
}

  async clickLogin() {
    await this.loginButton.click();


  }
  async clickUserIcon() {
  }
}
 