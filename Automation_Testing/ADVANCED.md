# Advanced Testing Patterns & Best Practices

## Advanced Page Object Patterns

### 1. Modal/Dialog Handling

```javascript
class ModalBase extends BasePage {
  constructor(page, modalSelector) {
    super(page);
    this.modalSelector = modalSelector;
  }

  async waitForModalToAppear() {
    await this.waitForElement(this.modalSelector, 5000);
  }

  async closeModal() {
    const closeBtn = this.page.locator(
      `${this.modalSelector} button[aria-label="close"]`
    );
    await closeBtn.click();
  }

  async isModalVisible() {
    return await this.isElementVisible(this.modalSelector);
  }
}

// Usage
class AddUserModal extends ModalBase {
  constructor(page) {
    super(page, '.modal-container');
    this.selectors = {
      ...this.selectors,
      nameInput: `${this.modalSelector} input[name="name"]`,
      saveButton: `${this.modalSelector} button:has-text("Save")`,
    };
  }

  async addUser(name, email) {
    await this.fillText(this.selectors.nameInput, name);
    await this.click(this.selectors.saveButton);
  }
}
```

### 2. Table/List Handling

```javascript
class TableBase extends BasePage {
  async getTableData() {
    const rows = this.page.locator('table tbody tr');
    const rowCount = await rows.count();
    const data = [];

    for (let i = 0; i < rowCount; i++) {
      const cells = rows.nth(i).locator('td');
      const cellTexts = [];
      const cellCount = await cells.count();

      for (let j = 0; j < cellCount; j++) {
        cellTexts.push(await cells.nth(j).textContent());
      }
      data.push(cellTexts);
    }

    return data;
  }

  async findRowByValue(columnIndex, value) {
    const rows = this.page.locator('table tbody tr');
    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      const cell = rows.nth(i).locator('td').nth(columnIndex);
      const cellText = await cell.textContent();

      if (cellText.includes(value)) {
        return rows.nth(i);
      }
    }
    return null;
  }

  async getRowCount() {
    return await this.page.locator('table tbody tr').count();
  }
}
```

### 3. Form Handling

```javascript
class FormBase extends BasePage {
  async fillForm(formData) {
    const formFields = Object.keys(formData);
    
    for (const field of formFields) {
      const selector = `input[name="${field}"], select[name="${field}"]`;
      const element = this.page.locator(selector);
      const tagName = await element.evaluate(el => el.tagName);

      if (tagName === 'SELECT') {
        await element.selectOption(formData[field]);
      } else {
        await element.fill(formData[field]);
      }
    }
  }

  async submitForm(submitButtonSelector) {
    await this.click(submitButtonSelector);
  }

  async getFormErrors() {
    const errors = this.page.locator('[role="alert"], .error');
    const errorCount = await errors.count();
    const errorMessages = [];

    for (let i = 0; i < errorCount; i++) {
      errorMessages.push(await errors.nth(i).textContent());
    }

    return errorMessages;
  }
}
```

---

## Advanced Test Techniques

### 1. Data-Driven Testing

```javascript
const { test, expect } = require('@playwright/test');
const testData = require('../data/dataDriven.json');

test.describe('Data-Driven Tests', () => {
  testData.loginTests.forEach(testCase => {
    test(`TC_${testCase.id} - ${testCase.description}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      await loginPage.navigateToLogin(env.baseUrl);
      
      await loginPage.login(testCase.email, testCase.password);
      
      if (testCase.shouldSucceed) {
        expect(page.url()).not.toContain('/login');
      } else {
        expect(await loginPage.getErrorMessage()).toContain(testCase.expectedError);
      }
    });
  });
});
```

### 2. API Integration Testing

```javascript
class APIHelper {
  constructor(page) {
    this.page = page;
  }

  async getUserViaAPI(userId) {
    return await this.page.request.get(`/api/users/${userId}`);
  }

  async createUserViaAPI(userData) {
    return await this.page.request.post('/api/users', {
      data: userData,
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async deleteUserViaAPI(userId) {
    return await this.page.request.delete(`/api/users/${userId}`);
  }
}

// Usage
test('Create user and verify in UI', async ({ page }) => {
  const apiHelper = new APIHelper(page);
  
  const newUser = {
    name: 'Test User',
    email: 'test@example.com',
  };

  const response = await apiHelper.createUserViaAPI(newUser);
  const userId = (await response.json()).id;

  // Now verify in UI
  await usersPage.navigateToUsersPage(env.baseUrl);
  const userExists = await usersPage.findUserByEmail(newUser.email);
  expect(userExists).toBeTruthy();
});
```

### 3. Visual Regression Testing

```javascript
const { test, expect } = require('@playwright/test');

test('Visual regression - Login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin(env.baseUrl);

  // Compare with baseline screenshot
  await expect(page).toHaveScreenshot('login-page.png');
});
```

### 4. Performance Testing

```javascript
class PerformanceHelper {
  async measurePageLoadTime(page) {
    const navigationTiming = await page.evaluate(() => {
      const timing = window.performance.timing;
      return {
        domLoad: timing.domInteractive - timing.navigationStart,
        pageLoad: timing.loadEventEnd - timing.navigationStart,
      };
    });
    return navigationTiming;
  }

  async measureAPIResponseTime(page, apiUrl) {
    const startTime = Date.now();
    await page.goto(apiUrl);
    const endTime = Date.now();
    return endTime - startTime;
  }
}

// Usage
test('Page load time should be < 3 seconds', async ({ page }) => {
  const perfHelper = new PerformanceHelper(page);
  const timing = await perfHelper.measurePageLoadTime(page);

  expect(timing.pageLoad).toBeLessThan(3000);
});
```

---

## Advanced Selectors & Locators

### 1. Complex XPath Selectors

```javascript
// Find parent element and interact with child
const selector = `//div[@class='user-row']//text()[contains(., '${email}')]/../../button[contains(@class, 'edit')]`;

// Find element by multiple conditions
const selector = `button:has-text("Submit"):has-text("Save")`;

// Find by partial attribute
const selector = `input[placeholder*="search"]`;

// Find by role
const selector = `button[role="tab"]`;

// Performance optimized
const selector = `.user-list > .user-item > button[data-action="edit"]`;
```

### 2. Dynamic Selectors

```javascript
class DynamicSelectors {
  // Build selector dynamically
  getButtonBySeverity(severity) {
    return `button[data-severity="${severity}"]`;
  }

  // Find nth element
  getNthRow(index) {
    return `table tbody tr:nth-child(${index})`;
  }

  // Find by contains text
  getButtonByText(text) {
    return `button:has-text("${text}")`;
  }

  // Find by data attribute
  getElementByData(key, value) {
    return `[data-${key}="${value}"]`;
  }
}
```

---

## Test Organization & Categorization

### 1. Test Tags & Groups

```javascript
test('@smoke @critical TC_001 - Login with valid credentials', async () => {
  // Critical login test
});

test('@regression TC_005 - Reset password functionality', async () => {
  // Regression test
});

test('@ui TC_010 - Visual elements check', async () => {
  // UI test
});

// Run by tag
// npx playwright test --grep "@smoke"
// npx playwright test --grep "@critical|@regression"
```

---

## Error Handling & Retry Logic

### 1. Custom Retry Logic

```javascript
async function retryOperation(
  operation,
  maxRetries = 3,
  delayMs = 1000
) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === maxRetries - 1) throw error;
      
      console.log(
        `Attempt ${attempt + 1} failed, retrying in ${delayMs}ms...`
      );
      await new Promise(resolve => 
        setTimeout(resolve, delayMs * Math.pow(2, attempt))
      );
    }
  }
}

// Usage
await retryOperation(
  async () => await page.click(selector),
  3,
  500
);
```

---

## CI/CD Integration

### 1. GitHub Actions Integration

```yaml
# .github/workflows/tests.yml
name: E2E Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm install
      - run: npx playwright install
      - run: npm test
      
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: test-results
          path: reports/
```

---

## Monitoring & Reporting

### Custom Report Generation

```javascript
class ReportGenerator {
  async generateCustomReport(testResults) {
    const report = {
      timestamp: new Date(),
      environment: process.env.TEST_ENV,
      totalTests: testResults.length,
      passed: testResults.filter(t => t.passed).length,
      failed: testResults.filter(t => !t.passed).length,
      duration: this.calculateDuration(testResults),
      tests: testResults,
    };

    return report;
  }
}
```

---

## Testing Best Practices Checklist

✅ Use Page Object Model consistently
✅ Keep tests independent and isolated
✅ Use descriptive test names with IDs
✅ Follow AAA pattern (Arrange, Act, Assert)
✅ Add proper logging throughout
✅ Use appropriate wait strategies
✅ Handle errors gracefully
✅ Keep selectors stable and efficient
✅ Document complex tests
✅ Maintain test data separately
✅ Review and refactor regularly
✅ Use CI/CD integration

---

Happy Testing! 🚀
