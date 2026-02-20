const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MasterPage = require('../pages/MasterPage');

const TIMESTAMP = Date.now();
const BASE_URL = 'https://qa.admin.ciphertc.com';

// Speciality options (exact display text from UI)
const SPECIALITIES = ['EIDBI', '245D', 'PCA', 'Adult Day Services'];

// ─── Generate exactly 10-char alphanumeric code ───────────────────────────────
function generateCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    // Generate exactly 10 characters
    for (let i = 0; i < 10; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

test.describe('Master Management', () => {
    // ─── SERVICE CODE TEST ───────────────────────────────────────────────────────
    test('Add USA Authorised Service Code under Master > Service Code', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // 1. Generate Test Data
        const code = generateCode();
        const speciality = SPECIALITIES[Math.floor(Math.random() * SPECIALITIES.length)];
        const description = `Auto-generated test service code ${code}`;

        const serviceCodeData = {
            code,
            speciality,
            description,
        };

        // Output planned values
        console.log('\n🔄 Starting Master → Service Code Test...');
        console.log('🎲 Randomised values (some handled internally by POM):');
        console.log(`   🔢 Code (10 chars)  : ${serviceCodeData.code}`);
        console.log(`   🩺 Speciality       : ${serviceCodeData.speciality}`);

        // 2. Login
        console.log('🔐 Logging in...');
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(10000); // 10s wait for SPA render

        // 3. Navigate to Master > Service Code
        console.log('🧭 Navigating to Master > Service Code...');
        await masterPage.navigateToMaster();
        await masterPage.navigateToServiceCode();

        // Check if we are on the right page
        await expect(page).toHaveURL(/.*\/admin\/master\/service-code/);

        // 4. Create Service Code
        console.log('➕ Clicking Add Service Codes...');
        await masterPage.clickAddServiceCode();

        console.log('📝 Filling form...');
        await masterPage.fillServiceCodeForm(serviceCodeData);

        // 5. Save and Verify
        console.log('💾 Saving Service Code...');
        await masterPage.clickSaveServiceCode();

        console.log('✅ Verifying success modal...');
        const successTitle = page.getByRole('heading', { name: /service code added successfully/i });
        await successTitle.waitFor({ state: 'visible', timeout: 30000 });

        console.log('🎉 Service Code creation successful, closing modal...');
        await masterPage.closeSuccessModal();
    });
});
