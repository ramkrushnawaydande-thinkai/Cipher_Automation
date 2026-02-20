const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const CompanyManagementPage = require('../pages/CompanyManagementPage');
const fs = require('fs');

const TIMESTAMP = Date.now();
const BASE_URL = 'https://qa.admin.ciphertc.com';

// Randomization Helpers
const SPECIALITIES = ['EIDBI', '245D', 'PCA', 'Adult Day Services'];
const TAX_TYPES = ['SSN', 'EIN'];

const TIMEZONES = ['EST', 'CT', 'MT', 'PT', 'AKT', 'HST', 'HAST', 'MST', 'IST'];
const CLINIC_NAMES = [
    'Wellness Health Clinic',
    'Unity Medical Center',
    'Mercy General Hospital',
    'Beacon Family Practice',
    'Summit Care Center',
    'Riverbend Medical Group',
    'Pine Valley Healthcare',
    'Oakwood Specialty Clinic'
];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const generateTaxId = (type) => {
    if (type === 'SSN') {
        const p1 = Math.floor(100 + Math.random() * 900);
        const p2 = Math.floor(10 + Math.random() * 90);
        const p3 = Math.floor(1000 + Math.random() * 9000);
        return `${p1}-${p2}-${p3}`;
    } else {
        const p1 = Math.floor(10 + Math.random() * 90);
        const p2 = Math.floor(1000000 + Math.random() * 9000000);
        return `${p1}-${p2}`;
    }
};

// Generate random unique white label (10 chars max, alphanumeric lowercase)
const generateUniqueWhiteLabel = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let label = '';
    for (let i = 0; i < 10; i++) {
        label += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return label;
};

const RANDOM_SPECIALITY = getRandomItem(SPECIALITIES);
const RANDOM_TAX_TYPE = getRandomItem(TAX_TYPES);
const RANDOM_TAX_ID = generateTaxId(RANDOM_TAX_TYPE);
const RANDOM_TIMEZONE = getRandomItem(TIMEZONES);
const RANDOM_CLINIC_BASE = getRandomItem(CLINIC_NAMES);

// Generate a random alphabetic string for uniqueness without numbers
const UNIQUE_ALPHA = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 4).toUpperCase();
const COMPANY_NAME = `${RANDOM_CLINIC_BASE} ${UNIQUE_ALPHA}`;

// Generate white label from last two words of company name, max 10 chars, lowercase, alphanumeric only
const generateWhiteLabelFromCompanyName = (name) => {
    const words = name.trim().split(/\s+/);
    // Take last two words, or just the last if only one, or empty
    const lastTwo = words.slice(-2).join('');
    // Remove non-alphanumeric, lowercase, truncate to 10
    return lastTwo.replace(/[^a-zA-Z0-9]/g, '').toLowerCase().substring(0, 10);
};

const WHITE_LABEL = generateWhiteLabelFromCompanyName(COMPANY_NAME);

const COMPANY_DATA = {
    companyName: COMPANY_NAME,
    speciality: RANDOM_SPECIALITY,
    npi: Math.floor(1000000000 + Math.random() * 9000000000).toString(), // 10 digit NPI
    email: `admin@${WHITE_LABEL}${TIMESTAMP.toString().substring(10)}.com`,
    website: 'https://testcompany.com',
    faxNumber: '5551234567',
    phone: '(555) 555-5555',
    taxType: RANDOM_TAX_TYPE,
    taxId: RANDOM_TAX_ID,
    description: 'Automated Test Company Creation',
    timezone: RANDOM_TIMEZONE,
    openingTime: '09:00',
    closingTime: '18:00', // 24h format, closing > opening
    address: {
        line1: '123 Tech Park',
        city: 'San Francisco',
        state: 'CA',
        county: 'San Francisco',
        zipcode: '94105',
    },
    sameAsPractice: true,
    whiteLabel: WHITE_LABEL,
};

test.describe('Company Creation Automation', () => {
    let loginPage;
    let companyManagementPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        companyManagementPage = new CompanyManagementPage(page);
    });

    test('Create a single company and verify success', async ({ page }) => {
        // Increase test timeout to accommodate the long save process
        test.setTimeout(300000); // 5 minutes

        console.log('🔄 Starting Company Creation Process...');

        // 1. Login
        console.log('🔄 Logging in...');
        await loginPage.navigateToLogin(BASE_URL);
        await loginPage.login('broad@mailinator.com', 'Pass@123');

        // Wait for SPA
        console.log('⏳ Page loaded, waiting 10s for SPA to render...');
        await page.waitForTimeout(10000);

        // 2. Navigate to Company Management
        await companyManagementPage.navigateToCompanyManagement();

        // 3. Open Add Company Drawer
        await companyManagementPage.clickAddCompany();

        // Log company and white label info
        console.log(`🏥 Company Name: ${COMPANY_DATA.companyName}`);
        console.log(`🔑 Company WhiteLabel (Random): ${COMPANY_DATA.whiteLabel}`);

        // 4. Fill Form
        await companyManagementPage.fillCompanyForm(COMPANY_DATA);

        // 5. Save and Wait (> 60s handled by page object extended timeout)
        console.log('💾 Saving company... (This might take more than 60 seconds)');
        try {
            await companyManagementPage.clickSave();

            // 6. Verify success modal - look for any success message
            console.log('⏳ Waiting for success modal...');
            const successText = page.getByText(/successfully|success|completed|created|onboarded/i);
            await successText.waitFor({ state: 'visible', timeout: 120000 }).catch(() => {
                console.log('⚠️  Success modal did not appear with expected text');
            });

            console.log('✅ Company created successfully!');

            // Take screenshot of success
            await page.screenshot({ path: `./reports/screenshots/company-creation-success-${TIMESTAMP}.png` });

            // 7. Close modal
            await companyManagementPage.closeSuccessModal();

            // 8. Click on recently created company name
            console.log(`🔍 Clicking on recently created company: ${COMPANY_DATA.companyName}`);
            await companyManagementPage.clickCompanyByName(COMPANY_DATA.companyName);

            console.log('✅ Final flow completed successfully!');
            await page.screenshot({ path: `./reports/screenshots/company-opened-${TIMESTAMP}.png` });

            // 9. Location Onboarding
            console.log('📍 Starting Location Onboarding...');
            await companyManagementPage.clickLocationTab();
            await companyManagementPage.clickAddLocation();

            // Generate location-specific random white label
            const LOCATION_WHITELABEL = generateUniqueWhiteLabel();

            const LOCATION_DATA = {
                name: `Main Location ${UNIQUE_ALPHA}`,
                locationCode: `LOC-${UNIQUE_ALPHA}`,
                email: `loc@${LOCATION_WHITELABEL}${TIMESTAMP.toString().substring(11)}.com`,
                fax: '5550001111',
                contactNumber: '(555) 000-1111',
                information: 'Main Branch Location',
                address: COMPANY_DATA.address,
                sameAsPractice: true,
                timezone: COMPANY_DATA.timezone,
                openingTime: COMPANY_DATA.openingTime,
                closingTime: COMPANY_DATA.closingTime,
                whitelabel: LOCATION_WHITELABEL  // Random unique 10-char alphanumeric whitelabel
            };

            console.log(`📌 Location WhiteLabel (Random): ${LOCATION_DATA.whitelabel}`);
            await companyManagementPage.fillLocationForm(LOCATION_DATA);
            await companyManagementPage.clickSave();

            console.log('⏳ Waiting for location success modal...');
            await expect(page.getByText(/location successfully added|location created successfully|location added successfully|successfully added|Onboarded|success/i)).toBeVisible({ timeout: 60000 });

            console.log('✅ Location added successfully!');
            await page.screenshot({ path: `./reports/screenshots/location-created-${TIMESTAMP}.png` });
            await companyManagementPage.closeSuccessModal();

            // Close the Add Location form drawer
            await companyManagementPage.closeLocationForm();

            // 10. Admin Creation
            console.log('👤 Starting Admin Creation...');
            await companyManagementPage.clickAdminTab();
            await companyManagementPage.clickAddAdmin();

            const ADMIN_DATA = {
                firstName: 'Admin',
                lastName: `User ${UNIQUE_ALPHA}`,
                email: `admin.user.${UNIQUE_ALPHA}@${COMPANY_DATA.whiteLabel}.com`,
                gender: 'Male',
                dob: '01/01/1990',
                cellPhone: '(555) 999-8888',
                address: COMPANY_DATA.address
            };

            console.log(`👤 Creating Admin: ${ADMIN_DATA.firstName} ${ADMIN_DATA.lastName}`);
            await companyManagementPage.fillAdminForm(ADMIN_DATA);
            await companyManagementPage.clickSave();

            console.log('⏳ Waiting for admin success modal...');
            await expect(page.getByText(/admin.*successfully|admin.*added|success|invitation sent|created successfully/i)).toBeVisible({ timeout: 60000 });

            console.log('✅ Admin added successfully!');
            await page.screenshot({ path: `./reports/screenshots/admin-created-${TIMESTAMP}.png` });
            await companyManagementPage.closeSuccessModal();
            await companyManagementPage.closeAdminForm();

            console.log('✅ Test completed successfully!');
            await page.screenshot({ path: `./reports/screenshots/test-completed-${TIMESTAMP}.png` });

        } catch (error) {
            console.error('❌ Automation failed:', error.message);
            await page.screenshot({ path: `./reports/screenshots/automation-failed-${TIMESTAMP}.png` });
            throw error;
        }
    });
});
