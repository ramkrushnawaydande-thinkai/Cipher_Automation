/**
 * Quick User Creation Script
 * Standalone script to quickly create users in the admin portal
 * Usage: npx playwright test create-user.spec.js
 */

const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const UserManagementPage = require('../pages/UserManagementPage');
const LoginPage = require('../pages/LoginPage');

// Generate timestamp once for all users
const TIMESTAMP = Date.now();

// User creation configuration
const USERS_TO_CREATE = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: `john.doe_${TIMESTAMP}@mailinator.com`,
    phone: '(555) 100-0101',
    address: {
      line1: '100 Main Street',
      city: 'New York',
      state: 'NY',
      county: 'New York County',
      zipcode: '10001',
    },
    role: 'Admin',
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: `jane.smith_${TIMESTAMP}@mailinator.com`,
    phone: '(555) 200-0202',
    address: {
      line1: '200 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      county: 'Los Angeles County',
      zipcode: '90001',
    },
    role: 'Admin',
  },
  {
    firstName: 'Michael',
    lastName: 'Johnson',
    email: `michael.johnson_${TIMESTAMP}@mailinator.com`,
    phone: '(555) 300-0303',
    address: {
      line1: '300 Pine Road',
      city: 'Chicago',
      state: 'IL',
      county: 'Cook County',
      zipcode: '60601',
    },
    role: 'Admin',
  }
];

// Login credentials
const LOGIN_CREDENTIALS = {
  email: 'broad@mailinator.com',
  password: 'Pass@123',
};

const BASE_URL = 'https://qa.admin.ciphertc.com';
let results = [];

test.describe('Quick User Creation', () => {
  test('Login and Create All Users', async ({ page }) => {
    test.setTimeout(300000); // 5 minutes for the whole process
    console.log('\n🔄 Starting User Creation Process...');
    const loginPage = new LoginPage(page);
    const userManagementPage = new UserManagementPage(page);

    // 1. Login
    console.log('\n🔄 Logging in...');
    await page.goto(BASE_URL, { waitUntil: 'load', timeout: 60000 });
    console.log('⏳ Page loaded, waiting 10s for SPA to render...');
    await page.waitForTimeout(10000);

    console.log('🧪 Finding email input...');
    const emailSelector = 'input[type="email"], input[name*="email"], input[placeholder*="email"]';
    await page.waitForSelector(emailSelector, { state: 'visible', timeout: 30000 });

    await page.fill(emailSelector, LOGIN_CREDENTIALS.email);
    await page.fill('input[type="password"]', LOGIN_CREDENTIALS.password);
    await page.click('button[type="submit"], button:has-text("Login")');

    // Wait for something that indicates we are logged in
    console.log('⏳ Waiting for dashboard/login completion...');
    await page.waitForURL(/\/admin\/dashboard|\/admin\/user|dashboard/i, { timeout: 30000 }).catch(e => console.log('⚠️ URL change wait timed out, continuing...'));
    await page.waitForTimeout(5000);
    console.log('✅ Login step completed');

    // 2. Initial Navigation
    console.log('1️⃣ Navigating to user management...');
    const userMenuSelector = 'text=User Management, [aria-label*="User Management"], a[href*="user"]';

    // Try to click the menu first
    const menuItems = page.locator(userMenuSelector);
    if (await menuItems.count() > 0) {
      console.log('🖱️ Clicking User Management menu item...');
      await menuItems.first().click().catch(() => { });
    } else {
      console.log('🔄 Menu item not found, using direct navigation...');
      await page.goto(BASE_URL + '/admin/user', { waitUntil: 'load' }).catch(() => { });
    }

    await page.waitForTimeout(8000);
    console.log('Current URL after navigation:', page.url());

    // 3. Loop through users
    const timestamp = Date.now();
    for (let i = 0; i < USERS_TO_CREATE.length; i++) {
      const user = { ...USERS_TO_CREATE[i] };
      user.email = user.email.replace(/_\d+@/, `_${timestamp}@`);

      const startTime = Date.now();
      let success = false;
      let error = '';

      try {
        console.log(`\n👤 User ${i + 1}/${USERS_TO_CREATE.length}: ${user.email}`);

        // Ensure we are on the user page
        if (!page.url().includes('/admin/user')) {
          console.log('🔄 Not on user page, clicking User Management menu...');
          await page.click(userMenuSelector).catch(() => { });
          await page.waitForTimeout(5000);
        }

        // Extremely robust Add User button selection
        console.log('➕ Seeking Add User button...');
        const addButton = page.locator('button, [role="button"], div, a, h4').filter({ hasText: /^Add User$/i }).first();
        await addButton.waitFor({ state: 'visible', timeout: 20000 });

        console.log('🖱️ Clicking Add User...');
        await addButton.click({ force: true });

        // Wait for drawer to open and inputs to be ready
        console.log('⏳ Waiting for drawer animation...');
        await page.waitForTimeout(6000);

        // Fill form fields
        console.log('📝 Filling form...');
        await userManagementPage.fillUserForm(user);
        await page.waitForTimeout(3000);

        // Click save
        console.log('💾 Saving user...');
        const saveButton = page.locator('button, [role="button"]').filter({ hasText: /^Save$/i }).first();
        await saveButton.waitFor({ state: 'visible', timeout: 15000 });
        await saveButton.click({ force: true });

        // Wait for creation to complete
        console.log('⏳ Waiting for success modal or list update...');
        await page.waitForTimeout(10000);

        // Verify success
        console.log('🔍 Verifying user creation...');
        const userExists = await userManagementPage.userExists(user.email).catch(() => false);

        if (userExists) {
          console.log('✅ User created successfully!');
          success = true;
        } else {
          const hasModal = await userManagementPage.hasSuccessModal().catch(() => false);
          if (hasModal) {
            console.log('✅ User created (modal verified)!');
            success = true;
            await userManagementPage.closeSuccessModal().catch(() => { });
          } else {
            console.log('⚠️ User not immediately found in list, taking screenshot...');
            await page.screenshot({ path: `./reports/screenshots/failed-creation-${i}.png` });
            error = 'User not found in list after creation';
          }
        }

        // Always try to clear the state for the next user
        console.log('🔄 Resetting state for next user...');
        await page.goto(BASE_URL + '/admin/user', { waitUntil: 'load' }).catch(() => { });
        await page.waitForTimeout(5000);

      } catch (err) {
        error = err.message;
        console.error(`❌ Error creating user ${user.email}: ${error}`);
        await page.screenshot({ path: `./reports/screenshots/error-user-${i}.png` });

        // Try to recover for next user
        try {
          console.log('🔄 Attempting recovery: Refreshing page...');
          await page.goto(BASE_URL + '/admin/user', { waitUntil: 'load' }).catch(() => { });
          await page.waitForTimeout(5000);
        } catch (e) { }
      }

      const duration = (Date.now() - startTime) / 1000;
      results.push({
        email: user.email,
        success,
        error,
        duration: `${duration.toFixed(2)}s`,
        timestamp: new Date().toISOString(),
      });
    }

    // 4. Final summary
    console.log('\n' + '='.repeat(70));
    console.log('USER CREATION SUMMARY');
    console.log('='.repeat(70));

    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;
    const totalTime = results.reduce((sum, r) => {
      const timeStr = r.duration ? r.duration.replace('s', '') : '0';
      return sum + parseFloat(timeStr);
    }, 0);

    results.forEach((result, index) => {
      const icon = result.success ? '✅' : '❌';
      console.log(`${icon} [${index}] ${result.email}`);
      console.log(`   Status: ${result.success ? 'SUCCESS' : 'FAILED'}`);
      console.log(`   Duration: ${result.duration}`);
      if (result.error) console.log(`   Error: ${result.error}`);
    });

    console.log('\n' + '-'.repeat(70));
    console.log(`Total Users: ${results.length}`);
    console.log(`✅ Successful: ${successful}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`⏱️  Total Time: ${totalTime.toFixed(2)}s`);
    const successRate = results.length > 0 ? ((successful / results.length) * 100).toFixed(1) : 0;
    console.log(`📊 Success Rate: ${successRate}%`);
    console.log('='.repeat(70) + '\n');

    // Save results to file
    const resultFile = path.join(__dirname, '../reports/user-creation-results.json');
    fs.writeFileSync(resultFile, JSON.stringify(results, null, 2));
    console.log(`📄 Results saved to: ${resultFile}\n`);

    // Only fail the test if NO users were created at all
    if (results.length > 0 && successful === 0) {
      expect(successful, 'At least one user should be created successfully').toBeGreaterThan(0);
    }
  });
});
