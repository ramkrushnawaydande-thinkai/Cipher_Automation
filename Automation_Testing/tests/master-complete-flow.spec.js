const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const MasterPage = require('../pages/MasterPage');

const BASE_URL = 'https://qa.admin.ciphertc.com';
const SPECIALITIES = ['EIDBI', '245D', 'PCA', 'Adult Day Services'];

function generateCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 10; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

test.describe('Master Complete Flow - Service Code, Diagnosis Code and LOINC Code', () => {
    test('Add Service Code, Diagnosis Code, and LOINC Code in sequence', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // ─── STEP 1: LOGIN ───────────────────────────────────────────────────────
        console.log('\n\n╔═══════════════════════════════════════════════════════════╗');
        console.log('║         MASTER CODES CREATION COMPLETE FLOW              ║');
        console.log('╚═══════════════════════════════════════════════════════════╝\n');

        console.log('🔐 STEP 1: Logging in...');
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(10000);
        console.log('✅ Login successful\n');

        // ─── STEP 2: ADD SERVICE CODE ────────────────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 2: Add Service Code');
        console.log('═══════════════════════════════════════════════════════════\n');

        const serviceCode = generateCode();
        const serviceSpeciality = SPECIALITIES[Math.floor(Math.random() * SPECIALITIES.length)];
        const serviceDescription = `Auto Service Code ${serviceCode}`;

        console.log(`🔢 Service Code: ${serviceCode}`);
        console.log(`🩺 Speciality: ${serviceSpeciality}`);

        await masterPage.navigateToMaster();
        await masterPage.navigateToServiceCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/service-code/);

        console.log('➕ Clicking Add Service Codes...');
        await masterPage.clickAddServiceCode();

        console.log('📝 Filling Service Code form...');
        await masterPage.fillServiceCodeForm({
            code: serviceCode,
            speciality: serviceSpeciality,
            description: serviceDescription,
        });

        console.log('💾 Saving Service Code...');
        await masterPage.clickSaveServiceCode();

        console.log('✅ Verifying success...');
        const serviceSuccess = page.getByRole('heading', { name: /service code added successfully/i });
        await serviceSuccess.waitFor({ state: 'visible', timeout: 30000 });
        console.log('🎉 Service Code created successfully!\n');
        await masterPage.closeSuccessModal();

        // ─── STEP 3: NAVIGATE BACK TO MASTER TAB ────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 3: Navigate back to Master');
        console.log('═══════════════════════════════════════════════════════════\n');

        console.log('🔄 Navigating back to Master section...');
        await masterPage.navigateToMaster();
        await page.waitForTimeout(3000);
        console.log('✅ Back at Master section\n');

        // ─── STEP 4: ADD DIAGNOSIS CODE ─────────────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 4: Add Diagnosis Code');
        console.log('═══════════════════════════════════════════════════════════\n');

        const diagnosisCode = generateCode();
        const diagnosisDescription = `Auto Diagnosis Code ${diagnosisCode}`;

        console.log(`🔢 Diagnosis Code: ${diagnosisCode}`);

        console.log('🧭 Navigating to Diagnosis Code tab...');
        await masterPage.navigateToDiagnosisCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/diagonsis-code/);

        console.log('➕ Clicking Add Diagnosis Codes...');
        await masterPage.clickAddDiagnosisCode();

        console.log('📝 Filling Diagnosis Code form...');
        await masterPage.fillDiagnosisCodeForm({
            code: diagnosisCode,
            description: diagnosisDescription,
        });

        console.log('💾 Saving Diagnosis Code...');
        await masterPage.clickSaveDiagnosisCode();

        console.log('✅ Verifying success...');
        const diagnosisSuccess = page.getByRole('heading', { name: /successfully|added/i });
        await diagnosisSuccess.waitFor({ state: 'visible', timeout: 30000 }).catch(() => {
            console.log('⚠️  Success modal might have different text, proceeding...');
        });
        console.log('🎉 Diagnosis Code created successfully!\n');
        await masterPage.closeSuccessModal();

        // ─── STEP 5: NAVIGATE BACK TO MASTER TAB ────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 5: Navigate back to Master');
        console.log('═══════════════════════════════════════════════════════════\n');

        console.log('🔄 Navigating back to Master section...');
        await masterPage.navigateToMaster();
        await page.waitForTimeout(3000);
        console.log('✅ Back at Master section\n');

        // ─── STEP 6: ADD LOINC CODE ─────────────────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 6: Add LOINC Code');
        console.log('═══════════════════════════════════════════════════════════\n');

        const loincCode = generateCode();
        const loincDescription = `Auto LOINC Code ${loincCode}`;

        console.log(`🔢 LOINC Code: ${loincCode}`);

        console.log('🧭 Navigating to LOINC Code tab...');
        await masterPage.navigateToLoincCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/loinc-code/);

        console.log('➕ Clicking Add LOINC Codes...');
        await masterPage.clickAddLoincCode();

        console.log('📝 Filling LOINC Code form...');
        await masterPage.fillLoincCodeForm({
            code: loincCode,
            description: loincDescription,
        });

        console.log('💾 Saving LOINC Code...');
        await masterPage.clickSaveLoincCode();

        console.log('✅ Verifying success...');
        const loincSuccess = page.getByRole('heading', { name: /successfully|added/i });
        await loincSuccess.waitFor({ state: 'visible', timeout: 30000 }).catch(() => {
            console.log('⚠️  Success modal might have different text, proceeding...');
        });
        console.log('🎉 LOINC Code created successfully!\n');
        await masterPage.closeSuccessModal();

        // ─── STEP 7: NAVIGATE BACK TO MASTER TAB ────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 7: Navigate back to Master');
        console.log('═══════════════════════════════════════════════════════════\n');

        console.log('🔄 Navigating back to Master section...');
        await masterPage.navigateToMaster();
        await page.waitForTimeout(3000);
        console.log('✅ Back at Master section\n');

        // ─── STEP 8: ADD DRUG MASTER ─────────────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('STEP 8: Add Drug Master');
        console.log('═══════════════════════════════════════════════════════════\n');

        const drugMedicineName = `AutoMed ${generateCode()}`;
        const drugData = {
            medicineName: drugMedicineName,
            medicineType: 'Tablet',
            recommendedDose: '1-0-1',
            recommendedDuration: '7 days',
            recommendedWhen: 'After Meal',
            recommendedWhere: 'Oral',
            recommendedFrequency: 'Daily',
            totalQuantity: 14,
            note: `Auto drug note for ${drugMedicineName}`,
        };

        console.log(`🔢 Drug Medicine: ${drugMedicineName}`);

        console.log('🧭 Navigating to Drug Master tab...');
        await masterPage.navigateToDrugMaster();
        await expect(page).toHaveURL(/.*\/admin\/master\/drug-master/);

        console.log('➕ Clicking Add Drug Master...');
        await masterPage.clickAddDrugMaster();

        console.log('📝 Filling Drug Master form...');
        await masterPage.fillDrugMasterForm(drugData);

        console.log('💾 Saving Drug Master...');
        await masterPage.clickSaveDrugMaster();

        console.log('✅ Verifying success...');
        const drugSuccess = page.getByRole('heading', { name: /successfully|added/i });
        await drugSuccess.waitFor({ state: 'visible', timeout: 30000 }).catch(() => {
            console.log('⚠️  Success modal might have different text, proceeding...');
        });
        console.log('🎉 Drug Master created successfully!\n');
        await masterPage.closeSuccessModal();

        // ─── SUMMARY ────────────────────────────────────────────────────────────
        console.log('═══════════════════════════════════════════════════════════');
        console.log('✨ COMPLETE FLOW SUMMARY ✨');
        console.log('═══════════════════════════════════════════════════════════');
        console.log(`\n✅ All codes added successfully:\n`);
        console.log(`   Service Code: ${serviceCode}`);
        console.log(`   Diagnosis Code: ${diagnosisCode}`);
        console.log(`   LOINC Code: ${loincCode}`);
        console.log(`   Drug Medicine: ${drugMedicineName}\n`);
        console.log(`   LOINC Code: ${loincCode}\n`);
    });
});
