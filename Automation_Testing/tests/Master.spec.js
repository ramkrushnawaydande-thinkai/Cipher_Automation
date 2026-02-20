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

test.describe('Master', () => {
    test('Create Service, Diagnosis, LOINC and Drug Master sequentially', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const masterPage = new MasterPage(page);

        // Login
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');
        await page.waitForTimeout(5000);

        // Service Code
        const serviceCode = generateCode();
        const serviceSpeciality = SPECIALITIES[Math.floor(Math.random() * SPECIALITIES.length)];
        await masterPage.navigateToMaster();
        await masterPage.navigateToServiceCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/service-code/);
        await masterPage.clickAddServiceCode();
        await masterPage.fillServiceCodeForm({ code: serviceCode, speciality: serviceSpeciality, description: `Auto Service ${serviceCode}` });
        await masterPage.clickSaveServiceCode();
        await masterPage.closeSuccessModal();

        // Diagnosis Code
        const diagnosisCode = generateCode();
        await masterPage.navigateToMaster();
        await masterPage.navigateToDiagnosisCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/diagonsis-code/);
        await masterPage.clickAddDiagnosisCode();
        await masterPage.fillDiagnosisCodeForm({ code: diagnosisCode, description: `Auto Diagnosis ${diagnosisCode}` });
        await masterPage.clickSaveDiagnosisCode();
        await masterPage.closeSuccessModal();

        // LOINC Code
        const loincCode = generateCode();
        await masterPage.navigateToMaster();
        await masterPage.navigateToLoincCode();
        await expect(page).toHaveURL(/.*\/admin\/master\/loinc-code/);
        await masterPage.clickAddLoincCode();
        await masterPage.fillLoincCodeForm({ code: loincCode, description: `Auto LOINC ${loincCode}` });
        await masterPage.clickSaveLoincCode();
        await masterPage.closeSuccessModal();

        // Drug Master
        const drugName = `AutoMed ${generateCode()}`;
        const drugData = {
            medicineName: drugName,
            medicineType: 'Tablet',
            recommendedDose: '1-0-1',
            recommendedDuration: '7 days',
            recommendedWhen: 'After Meal',
            recommendedWhere: 'Oral',
            recommendedFrequency: 'Daily',
            totalQuantity: 14,
            note: `Auto note ${drugName}`,
        };
        await masterPage.navigateToMaster();
        await masterPage.navigateToDrugMaster();
        await expect(page).toHaveURL(/.*\/admin\/master\/drug-master/);
        await masterPage.clickAddDrugMaster();
        await masterPage.fillDrugMasterForm(drugData);
        await masterPage.clickSaveDrugMaster();
        await masterPage.closeSuccessModal();

    });
});
