const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MasterPage = require('../pages/MasterPage');

const TIMESTAMP = Date.now();
const BASE_URL = 'https://qa.admin.ciphertc.com';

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

test.describe('Master > LOINC Code', () => {
    test('Add LOINC Code under Master > LOINC Code', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // 1. Generate Test Data
        const code = generateCode();
        const description = `Auto-generated test LOINC code ${code}`;

        const loincCodeData = {
            code,
            description,
        };

        // Output planned values
        console.log('\n🔄 Starting Master → LOINC Code Test...');
        console.log('🎲 Randomised values:');
        console.log(`   🔢 Code (10 chars)  : ${loincCodeData.code}`);

        // 2. Login
        console.log('🔐 Logging in...');
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(10000); // 10s wait for SPA render

        // 3. Navigate to Master > LOINC Code
        console.log('🧭 Navigating to Master > LOINC Code...');
        await masterPage.navigateToMaster();
        await masterPage.navigateToLoincCode();

        // Check if we are on the right page
        await expect(page).toHaveURL(/.*\/admin\/master\/loinc-code/);

        // 4. Create LOINC Code
        console.log('➕ Clicking Add LOINC Code...');
        await masterPage.clickAddLoincCode();

        console.log('📝 Filling form...');
        await masterPage.fillLoincCodeForm(loincCodeData);

        // 5. Save and Verify
        console.log('💾 Saving LOINC Code...');
        await masterPage.clickSaveLoincCode();

        console.log('✅ Verifying success modal...');
        const successTitle = page.getByRole('heading', { name: /LOINC code added successfully|successfully/i });
        await successTitle.waitFor({ state: 'visible', timeout: 30000 });

        console.log('🎉 LOINC Code creation successful, closing modal...');
        await masterPage.closeSuccessModal();
    });
});
