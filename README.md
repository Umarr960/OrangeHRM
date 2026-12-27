# orangehrm
OrangeHRM Web Application Testing using Playwright and JavaScript. Includes manual test cases, automation scripts, and Page Object Model (POM) implementation.


# OrangeHRM Web Application Testing

## Project Overview

This project focuses on testing the OrangeHRM web application using Manual Testing and Automation Testing.

The main objective is to verify the functionality of different application modules, identify defects, and ensure the application works as expected.

## Application Under Test

- **Application:** OrangeHRM
- **Website:** https://opensource-demo.orangehrmlive.com/
- **Testing Type:** Manual Testing and Automation Testing
- **Automation Tool:** Playwright
- **Programming Language:** JavaScript
- **IDE:** Visual Studio Code
- **Framework:** Page Object Model (POM)

## Project Objectives

- Understand the OrangeHRM application.
- Create and execute manual test cases.
- Automate test scenarios using Playwright.
- Validate application functionality.
- Identify and report bugs.
- Implement the Page Object Model (POM) framework.

## Modules Tested

- Login
- Dashboard
- Admin
- PIM (Personal Information Management)
- Leave
- Recruitment
- My Info

## Project Structure

```text
OrangeHRM/
│
├── BaseLibrary/
│   └── BaseClass.js
│
├── PageObject/
│   └── LoginPageObject.js
│
├── PageAction/
│   └── LoginPageAction.js
│
├── TestScript/
│   └── LoginTest.spec.js
│
└── README.md
```

## Testing Approach

### Manual Testing
- Functional Testing
- Positive Testing
- Negative Testing
- UI Testing
- Test Case Design

### Automation Testing
- Playwright Automation
- JavaScript
- Page Object Model (POM)
- Assertions
- Locators
- Test Execution

## How to Run the Project

1. Clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project in VS Code.

3. Install dependencies.

```bash
npm install
```

4. Install Playwright browsers.

```bash
npx playwright install
```

5. Run the test cases.

```bash
npx playwright test
```

6. Run tests in headed mode.

```bash
npx playwright test --headed
```

## Expected Outcome

- Verify OrangeHRM application functionality.
- Execute test cases successfully.
- Identify application defects.
- Improve understanding of software testing and automation.

## Author

**Umarali Mulla**

B.Tech Computer Science and Engineering

Skills: Manual Testing | Playwright | JavaScript | SQL | Automation Testing
