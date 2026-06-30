# Mageplaza UI Automation with Playwright

## Overview

This project contains automated tests built with **Playwright** using **TypeScript**.
 The tests validate the main user flows of the Mageplaza demo website, including 
 account registration, login, product selection, cart, and checkout billing information.


---

## Technologies

* Playwright
* TypeScript

---

## Project Structure

```
mageplaza-playwright/
│
├── fixtures/             
├── tests/               
├── utils/                
├── playwright.config.ts  
├── package.json
└── README.md
```

---

## Test Scenarios

The automated tests include scenarios such as:

* User registration with valid and invalid information
* Login with valid and invalid credentials
* Product selection
* Add product to cart
* Complete checkout with valid billing information

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install the dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the Playwright HTML report:

```bash
npx playwright show-report
```

---

## Project Goals

* Practice automation test with Playwright.
* Apply good automation practices.
* Build reusable and maintainable test code.
* Validate critical user workflows.

---

## Future Improvements

* Implement a complete Page Object Model (POM).
* Add more reusable fixtures.
* Increase negative and edge case coverage.
* Integrate the project with a CI/CD pipeline.
* Generate automated test reports.

---

## Author

**Danae De Jesus**
