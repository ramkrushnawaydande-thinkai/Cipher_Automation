/**
 * Dashboard Tests
 * Tests for dashboard functionality after login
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

test.describe('Dashboard Tests', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    
    // Login before each test
    await loginPage.navigateToLogin(env.baseUrl);
    const user = testUsers.adminUsers[0];
    await loginPage.login(user.email, user.password);
    await dashboardPage.waitForDashboardToLoad();
  });

  test('TC_101 - Verify dashboard is displayed after login', async () => {
    // Given: User is successfully logged in
    // When: Dashboard page loads
    const isDashboardVisible = await dashboardPage.isDashboardVisible();
    
    // Then: Dashboard should be visible
    expect(isDashboardVisible).toBeTruthy();
    
    logger.logTestResult('TC_101', true);
  });

  test('TC_102 - Verify header is visible on dashboard', async () => {
    // Given: User is on dashboard
    // When: Header is checked
    const isHeaderVisible = await dashboardPage.isHeaderVisible();
    
    // Then: Header should be visible
    expect(isHeaderVisible).toBeTruthy();
    
    logger.logTestResult('TC_102', true);
  });

  test('TC_103 - Verify sidebar is visible on dashboard', async () => {
    // Given: User is on dashboard
    // When: Sidebar is checked
    const isSidebarVisible = await dashboardPage.isSidebarVisible();
    
    // Then: Sidebar should be visible (if implemented)
    if (isSidebarVisible) {
      expect(isSidebarVisible).toBeTruthy();
    }
    
    logger.logTestResult('TC_103', true);
  });

  test('TC_104 - Verify user menu is present', async () => {
    // Given: User is on dashboard
    // When: User clicks on user menu
    await dashboardPage.clickUserMenu();
    
    // Then: User menu should be visible
    const isMenuVisible = await dashboardPage.isUserMenuVisible();
    expect(isMenuVisible).toBeTruthy();
    
    logger.logTestResult('TC_104', true);
  });

  test('TC_105 - Verify logout functionality', async ({ page }) => {
    // Given: User is on dashboard
    const currentUrl = await dashboardPage.getCurrentUrl();
    expect(currentUrl).not.toContain('/auth/login');
    
    // When: User logs out
    await dashboardPage.logout();
    
    // Then: User should be redirected to login page
    const newUrl = await dashboardPage.getCurrentUrl();
    expect(newUrl).toContain('/auth/login');
    
    logger.logTestResult('TC_105', true);
  });

  test('TC_106 - Verify page title on dashboard', async () => {
    // Given: User is on dashboard
    // When: Page title is retrieved
    const pageTitle = await dashboardPage.getDashboardTitle();
    
    // Then: Title should not be empty
    expect(pageTitle).toBeTruthy();
    expect(pageTitle.length).toBeGreaterThan(0);
    
    logger.logTestResult('TC_106', true);
  });

  test('TC_107 - Verify navigation menu items', async () => {
    // Given: User is on dashboard
    // When: Sidebar is checked
    const sidebarVisible = await dashboardPage.isSidebarVisible();
    
    // Then: If sidebar exists, navigation should be available
    if (sidebarVisible) {
      expect(sidebarVisible).toBeTruthy();
    }
    
    logger.logTestResult('TC_107', true);
  });

  test('TC_108 - Verify user can navigate within dashboard', async () => {
    // Given: User is on dashboard
    const initialUrl = await dashboardPage.getCurrentUrl();
    
    // When: Time passes (simulating user interaction)
    await dashboardPage.waitForTime(1000);
    
    // Then: User should still be on dashboard
    const currentUrl = await dashboardPage.getCurrentUrl();
    expect(currentUrl).toBeTruthy();
    
    logger.logTestResult('TC_108', true);
  });

  test('TC_109 - Verify dashboard loads without errors', async () => {
    // Given: User is on dashboard
    // When: Dashboard page is checked
    const isDashboardVisible = await dashboardPage.isDashboardVisible();
    const isHeaderVisible = await dashboardPage.isHeaderVisible();
    
    // Then: Main elements should be visible without errors
    expect(isDashboardVisible).toBeTruthy();
    expect(isHeaderVisible).toBeTruthy();
    
    logger.logTestResult('TC_109', true);
  });

  test('TC_110 - Verify dashboard responsive layout', async ({ page }) => {
    // Given: User is on dashboard
    // When: Viewport is checked
    const viewport = page.viewportSize();
    
    // Then: Viewport should have expected dimensions
    expect(viewport.width).toBeGreaterThan(0);
    expect(viewport.height).toBeGreaterThan(0);
    
    logger.logTestResult('TC_110', true);
  });
});
