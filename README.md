# Automation Test Engineer Technical Assessment (TypeScript)

Windows-ready project using **Selenium WebDriver (TS)** + **Playwright** with:
- Page Object Model (Selenium)
- Explicit waits
- Screenshot on failure
- JSON data-driven test
- Shared utility function usable in both frameworks

**Sample App URL (To-Do):** https://todomvc.com/examples/react/  
**Sample App URL (Login):** https://www.saucedemo.com/

---

## Prerequisites
- Windows 10/11
- Node.js 18+
- Google Chrome installed

## Setup
```bash
npm install
# (First run only) Install Playwright browsers
npx playwright install
```

## Run Selenium Tests
**To-Do (Add/Delete)**
```bash
npm run test:selenium
```

**SauceDemo Login**
```bash
npx ts-node src/selenium/tests/loginTest.ts
```

## Run Playwright Test
```bash
npm run test:playwright
```

## Project Structure
```
automation-assessment/
├── data/                 # JSON for data-driven tests
├── reports/screenshots/  # Failure screenshots
├── src/
│   ├── selenium/
│   │   ├── pages/        # Page Objects (POM)
│   │   ├── tests/        # Selenium test runner
│   │   └── utils/        # WebDriver builder
│   ├── playwright/       # Playwright spec
│   └── utils/            # Shared utilities
└── README.md
```

## Highlights
- **POM**: `TodoPage` and `LoginPage` encapsulate selectors/actions
- **Waits**: Uses `until.elementLocated` and action stability waits
- **Screenshots**: On failure -> `reports/screenshots/`
- **Data-Driven**: `data/testData.json` drives the add-item loop
- **Shared Utility**: `addTimestamp()` used in both Selenium & Playwright

## Assumptions
- Public demo apps (TodoMVC and SauceDemo) are used for stable automation.

## Notes
- On Windows, run commands in **PowerShell** or **Command Prompt**.
- If Chrome updates cause issues, ensure your Chrome is up-to-date. Selenium 4 uses the built-in driver manager.
