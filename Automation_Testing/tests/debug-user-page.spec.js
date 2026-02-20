/**
 * Debug Script - Check User Management Page Elements
 * Usage: npx playwright test debug-user-page.spec.js
 */

const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

const BASE_URL = 'https://qa.admin.ciphertc.com';
const LOGIN_CREDENTIALS = {
  email: 'broad@mailinator.com',
  password: 'Pass@123',
};

test.describe('Debug User Management Page', () => {
  test('Login and navigate to user management page', async ({ page }) => {
    console.log('\n🔄 Logging in...');
    const loginPage = new LoginPage(page);
    
    await loginPage.navigateToLogin(BASE_URL);
    await loginPage.login(LOGIN_CREDENTIALS.email, LOGIN_CREDENTIALS.password);
    
    await page.waitForTimeout(3000);
    console.log('✅ Logged in successfully');
    
    // Navigate to user management
    console.log('\n🔍 Navigating to user management page...');
    const userManagementUrl = `${BASE_URL}/admin/user`;
    await page.goto(userManagementUrl);
    await page.waitForTimeout(4000);
    
    console.log(`📍 Current URL: ${page.url()}`);
    
    // Take a screenshot
    await page.screenshot({ path: 'debug-user-page.png' });
    console.log('📸 Screenshot saved: debug-user-page.png');
    
    // Get page content
    const bodyContent = await page.locator('body').textContent();
    console.log(`\n📄 Page content length: ${bodyContent?.length || 0} characters`);
    console.log(`📄 Page title: ${await page.title()}`);
    
    // Check for Add User button
    const addUserButtons = await page.locator('button').all();
    console.log(`\n🔎 Found ${addUserButtons.length} buttons on page`);
    
    for (let i = 0; i < Math.min(5, addUserButtons.length); i++) {
      const text = await addUserButtons[i].textContent();
      console.log(`   Button ${i + 1}: "${text?.trim()}"`);
    }
    
    // Check for text "Add User"
    const addUserText = await page.locator('text=Add User').count();
    console.log(`\n✓ "Add User" text appears: ${addUserText} times`);
    
    // Check for any input fields
    const inputs = await page.locator('input').all();
    console.log(`✓ Input fields found: ${inputs.length}`);
    
    // Check for table
    const tables = await page.locator('table').all();
    console.log(`✓ Tables found: ${tables.length}`);
    
    // Try to find common selectors
    console.log('\n🔍 Testing selectors:');
    
    const selector1 = await page.locator('button:has-text("Add User")').count();
    console.log(`   button:has-text("Add User"): ${selector1}`);
    
    const selector2 = await page.locator('[aria-label="Add User"]').count();
    console.log(`   [aria-label="Add User"]: ${selector2}`);
    
    const selector3 = await page.locator('button').all();
    const addBtn = selector3.find(btn => btn.textContent().then(t => t?.includes('Add')));
    console.log(`   button with 'Add': ${addBtn ? 'Found' : 'Not found'}`);
    
    // Log full HTML for debugging
    const html = await page.content();
    console.log(`\n📋 HTML length: ${html.length} characters`);
    expect(html.length).toBeGreaterThan(0);
  });
});
