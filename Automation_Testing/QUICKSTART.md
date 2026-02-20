# Quick Start Guide

## Get Started in 5 Minutes

### 1. Install Dependencies
```bash
cd Automation_Testing
npm install
npm run install:browsers
```

### 2. Configure Test Environment
Edit `config/testConfig.js` and set your target URL and credentials.

### 3. Run Your First Test
```bash
# Run all tests
npm test

# Run headless (see browser)
npm run test:headed

# Run specific test
npm run test:auth

# Run in debug mode
npm run test:debug
```

### 4. View Test Report
```bash
npm run report
```

---

## Directory Quick Reference

| Directory | Purpose |
|-----------|---------|
| `pages/` | Page Object classes |
| `tests/` | Test specification files |
| `utils/` | Helper functions and logging |
| `config/` | Configuration files |
| `data/` | Test data (JSON files) |
| `reports/` | Generated test reports |

---

## Common Commands

```bash
# Run all tests
npm test

# Run tests with browser visible
npm run test:headed

# Run tests in debug mode
npm run test:debug

# Run specific test file
npm run test:auth
npm run test:dashboard

# Run tests for specific environment
npm run test:qa
npm run test:staging
npm run test:dev

# Run tests in specific browser
npm run test:chromium
npm run test:firefox

# Run mobile browser tests
npm run test:mobile

# Generate Playwright code recordings
npm run codegen

# View HTML report
npm run report
```

---

## Test Credentials

**Admin User:**
- Email: `broad@mailinator.com`
- Password: `Pass@123`
- URL: `https://qa.admin.ciphertc.com`

---

## Creating Your First Test

### 1. Create Login Page Object

```javascript
// pages/MyLoginPage.js
const BasePage = require('./BasePage');
const Logger = require('../utils/logger');

class MyLoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.logger = new Logger();
    
    this.selectors = {
      emailInput: 'input[type="email"]',
      passwordInput: 'input[type="password"]',
      loginButton: 'button[type="submit"]',
    };
  }

  async login(email, password) {
    await this.fillText(this.selectors.emailInput, email);
    await this.fillText(this.selectors.passwordInput, password);
    await this.click(this.selectors.loginButton);
  }
}

module.exports = MyLoginPage;
```

### 2. Create Test File

```javascript
// tests/myTest.spec.js
const { test, expect } = require('@playwright/test');
const MyLoginPage = require('../pages/MyLoginPage');
const { getEnvironment } = require('../config/testConfig');
const Logger = require('../utils/logger');

const logger = new Logger();
const env = getEnvironment();

test.describe('My Tests', () => {
  test('TC_001 - Login successfully', async ({ page }) => {
    const loginPage = new MyLoginPage(page);
    
    // Given
    await loginPage.navigateTo(env.baseUrl + '/login');
    
    // When
    await loginPage.login('broad@mailinator.com', 'Pass@123');
    
    // Then
    // Add your assertion here
    expect(page.url()).not.toContain('/login');
    
    logger.logTestResult('TC_001', true);
  });
});
```

### 3. Run Your Test

```bash
npm test
```

---

## Debugging Tips

### 1. Debug Mode
```bash
npm run test:debug
```
This opens the Playwright Inspector where you can:
- Step through code
- See what's happening in the browser
- Inspect elements

### 2. Take Screenshots
Add to your test:
```javascript
await loginPage.takeScreenshot('custom-name');
```

### 3. Enable Video Recording
Set in config:
```javascript
video: {
  enabled: true,
  path: './reports/videos',
}
```

### 4. View Logs
Check `reports/logs/` folder for detailed execution logs.

---

## Troubleshooting

### Q: Browsers not installing
```bash
npm run install:browsers
```

### Q: Tests timing out
Increase timeout in `config/testConfig.js`:
```javascript
timeouts: {
  long: 15000, // Increase this
}
```

### Q: Can't find elements
1. Check selectors using DevTools
2. Add waits: `await loginPage.waitForElement(selector)`
3. Run in debug mode to inspect

### Q: Report not generating
```bash
npm run report
```

---

## Next Steps

1. ✅ Install and run first test
2. 📖 Read the full [README.md](./README.md)
3. 🏗️ Create page objects for your pages
4. ✍️ Write test cases
5. 📊 Review reports
6. 🔄 Integrate with CI/CD

---

## Resources

- [Playwright Docs](https://playwright.dev)
- [POM Best Practices](https://playwright.dev/docs/pom)
- [Selectors](https://playwright.dev/docs/locators)

---

Happy Testing! 🚀
