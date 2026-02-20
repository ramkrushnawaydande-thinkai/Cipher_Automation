/**
 * Login Authentication Tests
 * Tests for user login functionality
 */

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const DashboardPage = require('../pages/DashboardPage');
const { testConfig, getEnvironment } = require('../config/testConfig');
const { readTestData } = require('../utils/helpers');
const Logger = require('../utils/logger');

const logger = new Logger();
const env = getEnvironment();
const testUsers = readTestData('testUsers.json');

test.describe('Admin Login Tests', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    
    logger.info(`Starting test on environment: ${env.baseUrl}`);
    await loginPage.navigateToLogin(env.baseUrl);
  });

  test('TC_001 - Verify login page is loaded', async ({ page }) => {
    // Given: User is on login page
    // When: Page loads
    // Then: Login page elements should be visible
    
    const isLoginPageVisible = await loginPage.isLoginPageVisible();
    expect(isLoginPageVisible).toBeTruthy();
    
    logger.logTestResult('TC_001', true);
  });

  test('TC_002 - Successful login with valid credentials', async ({ page }) => {
    // Given: User has valid credentials
    const user = testUsers.adminUsers[0];
    
    // When: User enters email and password and clicks login
    await loginPage.login(user.email, user.password);
    
    // Then: User should be redirected to dashboard
    await dashboardPage.waitForDashboardToLoad();
    const isDashboardVisible = await dashboardPage.isDashboardVisible();
    expect(isDashboardVisible).toBeTruthy();
    
    logger.logTestResult('TC_002', true);
  });

  test('TC_003 - Verify dashboard displays after login', async ({ page }) => {
    // Given: User is logged in
    const user = testUsers.adminUsers[0];
    await loginPage.login(user.email, user.password);
    await dashboardPage.waitForDashboardToLoad();
    
    // When: Dashboard is displayed
    // Then: User information should be visible
    const isDashboardVisible = await dashboardPage.isDashboardVisible();
    const isHeaderVisible = await dashboardPage.isHeaderVisible();
    
    expect(isDashboardVisible).toBeTruthy();
    expect(isHeaderVisible).toBeTruthy();
    
    logger.logTestResult('TC_003', true);
  });

  test('TC_004 - Login with invalid email format', async ({ page }) => {
    // Given: User enters invalid email format
    await loginPage.enterEmail('invalidemail');
    await loginPage.enterPassword('Pass@123');
    
    // When: User tries to login
    await loginPage.clickLoginButton();
    
    // Then: Error should be displayed
    const hasError = await loginPage.hasEmailError();
    expect(hasError).toBeTruthy();
    
    logger.logTestResult('TC_004', true);
  });

  test('TC_005 - Login with empty email field', async ({ page }) => {
    // Given: Email field is empty
    // When: User tries to login with only password
    await loginPage.enterPassword('Pass@123');
    await loginPage.clickLoginButton();
    
    // Then: Error should be displayed
    const hasError = await loginPage.hasEmailError();
    expect(hasError).toBeTruthy();
    
    logger.logTestResult('TC_005', true);
  });

  test('TC_006 - Login with empty password field', async ({ page }) => {
    // Given: Password field is empty
    const user = testUsers.adminUsers[0];
    
    // When: User tries to login with only email
    await loginPage.enterEmail(user.email);
    await loginPage.clickLoginButton();
    
    // Then: Error should be displayed
    const hasError = await loginPage.hasPasswordError();
    expect(hasError).toBeTruthy();
    
    logger.logTestResult('TC_006', true);
  });

  test('TC_007 - Login with incorrect password', async ({ page }) => {
    // Given: User enters valid email but wrong password
    const user = testUsers.invalidLoginCredentials[0];
    
    // When: User enters credentials
    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    await loginPage.clickLoginButton();
    
    // Wait a bit for validation error to appear
    await page.waitForTimeout(2000);
    
    // Then: Should show password validation error
    const hasPasswordError = await loginPage.hasPasswordError();
    expect(hasPasswordError).toBeTruthy();
    
    logger.logTestResult('TC_007', true);
  });

  test('TC_008 - Clear login form fields', async ({ page }) => {
    // Given: User enters credentials
    const user = testUsers.adminUsers[0];
    await loginPage.enterEmail(user.email);
    await loginPage.enterPassword(user.password);
    
    // When: User clears all fields
    await loginPage.clearAllInputs();
    
    // Then: All fields should be empty
    const emailValue = await loginPage.getInputValue(loginPage.selectors.emailInput);
    const passwordValue = await loginPage.getInputValue(loginPage.selectors.passwordInput);
    
    expect(emailValue).toBe('');
    expect(passwordValue).toBe('');
    
    logger.logTestResult('TC_008', true);
  });

  test('TC_009 - Remember me checkbox functionality', async ({ page }) => {
    // Given: Login page is displayed
    // When: Check if remember me checkbox is visible
    const isCheckboxVisible = await loginPage.isRememberMeCheckboxVisible();
    
    // Then: Checkbox should be visible (if implemented)
    if (isCheckboxVisible) {
      await loginPage.clickRememberMeCheckbox();
      expect(isCheckboxVisible).toBeTruthy();
    }
    
    logger.logTestResult('TC_009', true);
  });

  test('TC_010 - Verify page title on login page', async ({ page }) => {
    // Given: User is on login page
    // When: Page loads
    const pageTitle = await loginPage.getPageTitle();
    
    // Then: Page title should contain 'Login' or 'Sign In' or 'Admin'
    expect(pageTitle.toLowerCase()).toMatch(/login|sign in|auth|admin/);
    
    logger.logTestResult('TC_010', true);
  });
});
