const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MasterPage = require('../pages/MasterPage');

const BASE_URL = 'https://qa.admin.ciphertc.com';

// ─── Helpers ──────────────────────────────────────────────────────────────────
function generateCode(length = 10) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

function randomAlpha(length = 6) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// ─── Test Suite ───────────────────────────────────────────────────────────────
test.describe('Master > Service Code, Diagnosis Code, LOINC Code & Drug Master', () => {

    test('Add Service Code, Diagnosis Code, LOINC Code and Drug Master under Master', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // ── Login ────────────────────────────────────────────────────────────
        console.log('\n🔐 Logging in...');
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(10000);

        // ════════════════════════════════════════════════════════════════════
        // 1. SERVICE CODE
        // ════════════════════════════════════════════════════════════════════
        const serviceCode = generateCode(10);
        const serviceCodeData = {
            code: serviceCode,
            description: `Auto-generated test service code ${serviceCode}`,
        };

        console.log('\n🧭 Navigating to Master > Service Code...');
        await masterPage.navigateToMaster();
        await masterPage.navigateToServiceCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/service-code/);

        console.log('➕ Clicking Add Service Codes...');
        await masterPage.clickAddServiceCode();

        console.log('📝 Filling Service Code form...');
        await masterPage.fillServiceCodeForm(serviceCodeData);

        console.log('💾 Saving Service Code...');
        await masterPage.clickSaveServiceCode();

        console.log('✅ Verifying Service Code success modal...');
        const serviceSuccessTitle = page.getByRole('heading', { name: /service code added successfully/i });
        await serviceSuccessTitle.waitFor({ state: 'visible', timeout: 30000 });
        console.log('🎉 Service Code creation successful!');
        await masterPage.closeSuccessModal();

        // ════════════════════════════════════════════════════════════════════
        // 2. DIAGNOSIS CODE
        // ════════════════════════════════════════════════════════════════════
        const diagCode = `DIAG-${generateCode(6)}`;
        const diagData = {
            code: diagCode,
            description: `Auto-generated diagnosis code ${diagCode}`,
        };

        console.log('\n🧭 Navigating to Master > Diagnosis Code...');
        await masterPage.navigateToDiagnosisCode();

        console.log('➕ Clicking Add Diagnosis Code...');
        await masterPage.clickAddDiagnosisCode();

        console.log('📝 Filling Diagnosis Code form...');
        await masterPage.fillDiagnosisCodeForm(diagData);

        console.log('💾 Saving Diagnosis Code...');
        await masterPage.clickSaveDiagnosisCode();

        console.log('✅ Verifying Diagnosis Code success modal...');
        const diagSuccessTitle = page.getByRole('heading', { name: /successfully/i });
        await diagSuccessTitle.waitFor({ state: 'visible', timeout: 30000 });
        console.log('🎉 Diagnosis Code creation successful!');
        await masterPage.closeSuccessModal();

        // ════════════════════════════════════════════════════════════════════
        // 3. LOINC CODE
        // ════════════════════════════════════════════════════════════════════
        const loincCode = `LOINC-${generateCode(6)}`;
        const loincData = {
            code: loincCode,
            description: `Auto-generated LOINC code ${loincCode}`,
        };

        console.log('\n🧭 Navigating to Master > LOINC Code...');
        await masterPage.navigateToLoincCode();

        console.log('➕ Clicking Add LOINC Code...');
        await masterPage.clickAddLoincCode();

        console.log('📝 Filling LOINC Code form...');
        await masterPage.fillLoincCodeForm(loincData);

        console.log('💾 Saving LOINC Code...');
        await masterPage.clickSaveLoincCode();

        console.log('✅ Verifying LOINC Code success modal...');
        const loincSuccessTitle = page.getByRole('heading', { name: /successfully/i });
        await loincSuccessTitle.waitFor({ state: 'visible', timeout: 30000 });
        console.log('🎉 LOINC Code creation successful!');
        await masterPage.closeSuccessModal();

        // ════════════════════════════════════════════════════════════════════
        // 4. DRUG MASTER
        // ════════════════════════════════════════════════════════════════════
        const drugSuffix = randomAlpha(5);
        const drugData = {
            medicineName: `AutoMed-${drugSuffix}`,
            medicineType: `Tablet`,
            recommendedDose: `1-0-1`,
            recommendedDuration: `7 Days`,
            recommendedWhen: `After Meal`,
            recommendedWhere: `Oral`,
            recommendedFrequency: `Once Daily`,
            totalQuantity: 10,
            note: `Auto-generated drug master ${drugSuffix}`,
        };

        console.log('\n🧭 Navigating to Master > Drug Master...');
        await masterPage.navigateToDrugMaster();

        console.log('➕ Clicking Add Drug Master...');
        await masterPage.clickAddDrugMaster();

        console.log('📝 Filling Drug Master form...');
        await masterPage.fillDrugMasterForm(drugData);

        console.log('💾 Saving Drug Master...');
        await masterPage.clickSaveDrugMaster();

        console.log('✅ Verifying Drug Master success modal...');
        const drugSuccessTitle = page.getByRole('heading', { name: /successfully/i });
        await drugSuccessTitle.waitFor({ state: 'visible', timeout: 30000 });
        console.log('🎉 Drug Master creation successful!');
        await masterPage.closeSuccessModal();

        console.log('\n✅ All Master section entries created successfully!');
    });
});
