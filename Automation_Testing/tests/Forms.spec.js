const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MasterPage = require('../pages/MasterPage');

const BASE_URL = 'https://qa.admin.ciphertc.com';

test.describe('Forms', () => {
    test('Create Patient Intake form via Form Builder', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // Login
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(5000);

        // Navigate to Forms and create Patient Intake form
        await masterPage.navigateToMaster();
        await masterPage.navigateToForms();
        await expect(page).toHaveURL(/.*\/admin\/master\/forms/);
        await masterPage.clickAddForm();
        await masterPage.createPatientIntakeForm();
    });
});
