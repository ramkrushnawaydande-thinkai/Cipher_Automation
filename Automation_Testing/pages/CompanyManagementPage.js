const BasePage = require('./BasePage');

class CompanyManagementPage extends BasePage {
    constructor(page) {
        super(page);
        this.locators = {
            // Sidebar / Navigation
            companyMenu: page.locator('li').getByText(/^Company Management$/i),
            addCompanyButton: page.locator('button, div[role="button"], h4').filter({ hasText: /^Add Company$/i }),

            // General Info
            companyName: page.locator('input[name="companyName"]'),
            speciality: page.locator('input[id="specialityEntities"]'),
            specialityListbox: page.locator('ul[role="listbox"]'),
            npi: page.locator('input[name="npi"]'),
            email: page.locator('input[name="email"]'),
            website: page.locator('input[name="website"]'),
            faxNumber: page.locator('input[name="faxNumber"]'),
            phone: page.locator('input[name="contactNumber"]'),
            federalTaxType: page.locator('div[role="button"]').filter({ hasText: /Select federal tax type|SSN|EIN/i }).or(page.locator('div[role="combobox"]').filter({ hasText: /Select federal tax type|SSN|EIN/i })),
            taxId: page.locator('input[name="taxId"]'),
            description: page.locator('textarea[name="description"]'),

            // Practice Address
            practiceAddressLine1: page.locator('input[name="practiceAddress.line1"]'),
            practiceAddressCity: page.locator('input[name="practiceAddress.city"]'),
            practiceAddressState: page.locator('input[name="practiceAddress.state"]'),
            practiceAddressCounty: page.locator('input[name="practiceAddress.county"]'),
            practiceAddressZip: page.locator('input[name="practiceAddress.zipcode"]'),

            // Practice Hours
            timezone: page.locator('h3').filter({ hasText: /Timezone/i }).locator('..').locator('..').locator('div[role="combobox"], div[role="button"]').first(),
            dayOpeningTime: (index) => page.locator(`input[name="practiceHourEntities[${index}].openingTime"]`),
            dayClosingTime: (index) => page.locator(`input[name="practiceHourEntities[${index}].closingTime"]`),
            copyToAllCheckbox: page.locator('input[name="isSameAsPracticeHours"]'),

            // Headers for scrolling
            billingAddressHeader: page.locator('h2').filter({ hasText: /Billing Address/i }),
            practiceHoursHeader: page.locator('h2').filter({ hasText: /Practice Hours/i }),

            // Billing Address
            sameAsPracticeCheckbox: page.locator('input[name="isSameAsPracticeAddress"]'),

            // Portal Settings
            whiteLabel: page.locator('input[name="whitelabel"]'),

            // Footer Buttons
            saveButton: page.locator('button').filter({ hasText: /^Save$/i }),
            cancelButton: page.locator('div').filter({ hasText: /^Cancel$/i }),

            // Modals
            successModal: page.getByText(/company onboarded successfully/i),
            okButton: page.getByRole('button', { name: /Okay/i }).or(page.locator('button').filter({ hasText: /^(OK|Okay)$/i })),

            // Table
            companyTableRow: (name) => page.locator('table, [role="grid"], [class*="table"]').locator('tr, [role="row"]').filter({ hasText: name }).first(),
            companyNameInTable: (name) => page.locator('span, a, p, div').filter({ hasText: name }).first(),

            // Company Tabs
            locationTab: page.locator('div, button, p').filter({ hasText: /^Location$/i }),
            addLocationButton: page.locator('button, div[role="button"], h4').filter({ hasText: /^Add Location$/i }),

            // Location Form
            locationName: page.locator('input[name="name"]'),
            locationCode: page.locator('input[name="locationCode"]'),
            locationEmail: page.locator('input[name="email"]'),
            locationFax: page.locator('input[name="fax"]'),
            locationContact: page.locator('input[name="contactNumber"]'),
            locationInfo: page.locator('textarea[name="information"]'),
            locationWhitelabel: page.locator('input[name="whitelabel"]'),
            locationAddressLine1: page.locator('input[name="physicalAddress.line1"]'),
            locationCity: page.locator('input[name="physicalAddress.city"]'),
            locationState: page.locator('input[name="physicalAddress.state"]'),
            locationCounty: page.locator('input[name="physicalAddress.county"]'),
            locationZip: page.locator('input[name="physicalAddress.zipcode"]'),
            locationSameAsPractice: page.locator('input[name="isSameAsPracticeAddress"]'),
            billingAddressHeader: page.locator('h2').filter({ hasText: /Billing Address/i }),

            // Admin Tab & Form
            adminTab: page.locator('div, button, p').filter({ hasText: /^Admin$/i }),
            addAdminButton: page.locator('div, button').filter({ hasText: /^Add Admin$/i }),

            // Admin Form Fields
            adminFirstName: page.locator('input[name="firstName"]'),
            adminLastName: page.locator('input[name="lastName"]'),
            adminEmail: page.locator('input[name="email"]'),
            adminDob: page.locator('input[name="dob"]'),
            adminGender: page.locator('div[role="combobox"]').filter({ hasText: /Select|Male|Female|Other/i }),
            adminCellPhone: page.locator('input[name="cellPhone"]'),
            adminWorkPhone: page.locator('input[name="workPhone"]'),

            adminAddressLine1: page.locator('input[name="address.line1"]'),
            adminCity: page.locator('input[name="address.city"]'),
            adminState: page.locator('input[name="address.state"]'),
            adminCounty: page.locator('input[name="address.county"]'),
            adminZip: page.locator('input[name="address.zipcode"]'),

            // Admin Success Modal
            adminSuccessModal: page.getByText(/admin.*added|admin.*created|success|invitation sent/i),
        };
    }

    async navigateToCompanyManagement() {
        this.logger.info('Navigating to Company Management');
        // Reusing the same pattern as user management
        const sidebarItem = this.page.locator('li').filter({ hasText: /^Company Management$/i }).or(this.page.locator('a').filter({ hasText: /^Company Management$/i }));
        if (await sidebarItem.first().isVisible()) {
            await sidebarItem.first().click();
        } else {
            await this.page.goto(this.page.url().split('/admin')[0] + '/admin/company');
        }
        await this.page.waitForTimeout(5000); // Wait for SPA render
    }

    async clickAddCompany() {
        this.logger.info('Clicking Add Company button');
        await this.locators.addCompanyButton.first().click();
        await this.page.waitForTimeout(2000); // Wait for drawer animation
    }

    async fillCompanyForm(data) {
        this.logger.info('Filling company form with data');

        if (data.companyName) {
            this.logger.info('Entering company name...');
            await this.fillText(this.locators.companyName, data.companyName);
        }

        if (data.speciality) {
            this.logger.info(`Selecting speciality: ${data.speciality}`);
            await this.locators.speciality.click();
            await this.page.waitForTimeout(1000);

            // Type the speciality to filter
            await this.locators.speciality.fill(data.speciality);
            await this.page.waitForTimeout(1500);

            // Try to find the option in the listbox or any li with text
            const option = this.page.locator('li').filter({ hasText: new RegExp(`^${data.speciality}$`, 'i') }).first();
            if (await option.isVisible()) {
                await option.click();
                this.logger.info('Speciality selected');
            } else {
                // Fallback: If exact match isn't visible, try partial match or ArrowDown/Enter
                this.logger.warn('Exact speciality option not visible, trying partial match');
                const partialOption = this.page.locator('li').filter({ hasText: data.speciality }).first();
                if (await partialOption.isVisible()) {
                    await partialOption.click();
                } else {
                    await this.page.keyboard.press('ArrowDown');
                    await this.page.keyboard.press('Enter');
                }
            }
            await this.page.waitForTimeout(500);
        }

        if (data.npi) {
            this.logger.info('Entering NPI...');
            await this.fillText(this.locators.npi, data.npi);
        }
        if (data.email) await this.fillText(this.locators.email, data.email);
        if (data.website) await this.fillText(this.locators.website, data.website);
        if (data.faxNumber) await this.fillText(this.locators.faxNumber, data.faxNumber);
        if (data.phone) {
            await this.fillText(this.locators.phone, data.phone);
            // User requested scrolling after phone
            this.logger.info('Scrolling after phone field...');
            try {
                // Try scrolling to Tax ID field as it might be more stable than the Select button
                await this.locators.taxId.scrollIntoViewIfNeeded({ timeout: 5000 });
            } catch (e) {
                this.logger.warn('Failed to scroll to Tax ID, using PageDown as fallback');
                await this.page.keyboard.press('PageDown');
            }
        }

        if (data.taxType) {
            this.logger.info(`Selecting tax type: ${data.taxType}`);
            await this.locators.federalTaxType.first().click();
            await this.page.waitForTimeout(1000);

            // MUI Select options are rendered in a popover, look for li with text
            const opt = this.page.locator('li[role="option"], li[role="menuitem"]').filter({ hasText: new RegExp(`^${data.taxType}$`, 'i') }).first();
            await opt.click();
            this.logger.info('Tax type selected');
        }

        if (data.taxId) {
            this.logger.info('Entering Tax ID...');
            await this.fillText(this.locators.taxId, data.taxId);
        }
        if (data.description) await this.fillText(this.locators.description, data.description);

        // User Flow: After description -> Practice address
        this.logger.info('Filling addresses...');
        // Practice Address
        if (data.address) {
            this.logger.info('Entering Practice Address...');
            if (data.address.line1) await this.fillText(this.locators.practiceAddressLine1, data.address.line1);
            if (data.address.city) await this.fillText(this.locators.practiceAddressCity, data.address.city);
            if (data.address.state) await this.fillText(this.locators.practiceAddressState, data.address.state);
            if (data.address.county) await this.fillText(this.locators.practiceAddressCounty, data.address.county);
            if (data.address.zipcode) {
                await this.fillText(this.locators.practiceAddressZip, data.address.zipcode);
            }
        }

        // Same as practice checkbox
        if (data.sameAsPractice !== undefined) {
            this.logger.info('Setting Same as Practice checkbox...');
            await this.locators.billingAddressHeader.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(1000);
            const isChecked = await this.locators.sameAsPracticeCheckbox.isChecked();
            if (isChecked !== data.sameAsPractice) {
                await this.locators.sameAsPracticeCheckbox.click({ force: true });
            }
        }

        // Practice Hours
        this.logger.info('Scrolling to Practice Hours section...');
        await this.locators.practiceHoursHeader.scrollIntoViewIfNeeded();

        if (data.timezone) {
            this.logger.info(`Selecting timezone: ${data.timezone}`);
            await this.locators.timezone.scrollIntoViewIfNeeded();
            await this.locators.timezone.click({ timeout: 10000 });
            await this.page.waitForTimeout(1500); // Wait for dropdown

            // Look for option in the whole page as MUI renders it in a portal
            const opt = this.page.locator('li[role="option"]').filter({ hasText: new RegExp(`^${data.timezone}$`, 'i') }).first();
            await opt.click({ timeout: 5000 });
            this.logger.info('Timezone selected');
            await this.page.waitForTimeout(500);
        }

        if (data.openingTime && data.closingTime) {
            this.logger.info(`Setting practice hours for days MON-SUN: ${data.openingTime} - ${data.closingTime}`);
            // Days: Monday is 0, Tuesday 1, ..., Sunday 6
            for (let i = 0; i < 7; i++) {
                this.logger.info(`Setting hours for day index ${i}`);
                await this.locators.dayOpeningTime(i).fill(data.openingTime);
                await this.locators.dayClosingTime(i).fill(data.closingTime);
            }
            this.logger.info('All 7 days practice hours set');
        }

        // White label
        if (data.whiteLabel) {
            this.logger.info('Entering White Label...');
            await this.locators.whiteLabel.scrollIntoViewIfNeeded();
            await this.fillText(this.locators.whiteLabel, data.whiteLabel);
        }

        this.logger.info('Company form filled successfully');
    }

    async clickSave() {
        this.logger.info('Clicking Save button (Extended Timeout)');
        // Extended timeout as requested (> 60s)
        await this.locators.saveButton.click({ timeout: 120000 });
        this.logger.info('Save button clicked, waiting for processing...');
    }

    async taxTypeOption(type) {
        const loc = this.page.locator('li[role="option"]').filter({ hasText: new RegExp(`^${type}$`, 'i') });
        await loc.waitFor({ state: 'visible' });
        return loc;
    }

    async closeSuccessModal() {
        this.logger.info('Attempting to close success modal');
        try {
            // Wait a bit for any modal to appear
            await this.page.waitForTimeout(1000);
            const okBtn = this.locators.okButton.first();

            // Try to wait for button visibility, but don't fail if it times out
            try {
                await okBtn.waitFor({ state: 'visible', timeout: 15000 });
            } catch (e) {
                this.logger.warn('OK button not found try with generic button');
            }

            // Click if visible
            let isVisible = false;
            try {
                isVisible = await okBtn.isVisible({ timeout: 5000 }).catch(() => false);
            } catch (e) {
                // Page might have issues, skip click
                isVisible = false;
            }

            if (isVisible) {
                try {
                    await okBtn.click({ timeout: 5000 });
                    this.logger.info('Success modal closed via OK button');
                } catch (e) {
                    this.logger.warn(`Click failed: ${e.message}`);
                }
            } else {
                // Try pressing Enter or Escape only if page is still active
                this.logger.warn('OK button not visible, trying keyboard');
                try {
                    const page = this.page;
                    if (page && !page.isClosed()) {
                        await page.keyboard.press('Enter').catch(() => null);
                        this.logger.info('Pressed Enter key');
                    }
                } catch (e) {
                    this.logger.warn(`Could not press key: ${e.message}`);
                }
            }

            await this.page.waitForTimeout(2000);
        } catch (error) {
            this.logger.warn(`Failed to close success modal: ${error.message}`);
        }
    }

    async closeLocationSuccessModal() {
        this.logger.info('Attempting to close location success modal');
        try {
            const modalText = this.page.getByText(/location.*successfully|location.*added|location.*created/i);
            await modalText.waitFor({ state: 'visible', timeout: 30000 });
            const okBtn = this.locators.okButton.first();
            await okBtn.waitFor({ state: 'visible', timeout: 5000 });
            await okBtn.click();
            this.logger.info('Location success modal closed via OK button');
            await this.page.waitForTimeout(2000);
        } catch (error) {
            this.logger.warn(`Failed to close location success modal: ${error.message}`);
            await this.page.keyboard.press('Escape');
        }
    }

    async clickCompanyByName(name) {
        this.logger.info(`Clicking on company name: ${name}`);
        // First try to find it in the table
        const row = this.locators.companyTableRow(name);
        const nameLink = row.locator('span, a, p, div').filter({ hasText: name }).first();

        if (await nameLink.isVisible()) {
            await nameLink.click();
        } else {
            // Fallback: search in whole page
            await this.locators.companyNameInTable(name).click();
        }
        this.logger.info('Company name clicked');
        await this.page.waitForTimeout(3000);
    }

    async clickLocationTab() {
        this.logger.info('Clicking on Location tab');
        await this.locators.locationTab.first().click();
        await this.page.waitForTimeout(2000);
    }

    async clickAddLocation() {
        this.logger.info('Clicking Add Location button');
        await this.locators.addLocationButton.first().click();
        await this.page.waitForTimeout(2000);
    }

    async fillLocationForm(data) {
        this.logger.info('Filling location form');

        if (data.name) await this.fillText(this.locators.locationName, data.name);
        if (data.locationCode) await this.fillText(this.locators.locationCode, data.locationCode);
        if (data.email) await this.fillText(this.locators.locationEmail, data.email);
        if (data.fax) await this.fillText(this.locators.locationFax, data.fax);
        if (data.contactNumber) await this.fillText(this.locators.locationContact, data.contactNumber);
        if (data.information) {
            await this.fillText(this.locators.locationInfo, data.information);
            // Scroll the form down after filling information field
            await this.page.waitForTimeout(500);
            await this.page.evaluate(() => {
                const form = document.querySelector('form') || document.querySelector('[role="dialog"]');
                if (form) form.scrollTop += 300;
            });
            await this.page.waitForTimeout(800);
        }

        // Try to fill whitelabel if field exists (optional field)
        if (data.whitelabel) {
            try {
                this.logger.info(`Attempting to set location whitelabel: ${data.whitelabel}`);
                const whitelabelField = this.page.locator('input[name="whitelabel"]');
                const isVisible = await whitelabelField.isVisible().catch(() => false);
                if (isVisible) {
                    await this.fillText(whitelabelField, data.whitelabel);
                } else {
                    this.logger.info('Location whitelabel field not found in form, skipping');
                }
            } catch (error) {
                this.logger.info(`Location whitelabel field not available: ${error.message}`);
            }
        }

        // Address
        if (data.address) {
            if (data.address.line1) await this.fillText(this.locators.locationAddressLine1, data.address.line1);
            if (data.address.city) await this.fillText(this.locators.locationCity, data.address.city);
            if (data.address.state) await this.fillText(this.locators.locationState, data.address.state);
            if (data.address.county) await this.fillText(this.locators.locationCounty, data.address.county);
            if (data.address.zipcode) await this.fillText(this.locators.locationZip, data.address.zipcode);
        }

        if (data.sameAsPractice !== undefined) {
            this.logger.info('Setting Same as Practice (Location Form)');
            await this.locators.billingAddressHeader.scrollIntoViewIfNeeded();
            const isChecked = await this.locators.locationSameAsPractice.isChecked();
            if (isChecked !== data.sameAsPractice) {
                await this.locators.locationSameAsPractice.click({ force: true });
            }
        }

        // Practice Hours for Location
        if (data.timezone) {
            this.logger.info(`Selecting timezone for location: ${data.timezone}`);
            await this.locators.timezone.scrollIntoViewIfNeeded();
            await this.locators.timezone.click({ timeout: 10000 });
            await this.page.waitForTimeout(1500);
            const opt = this.page.locator('li[role="option"]').filter({ hasText: new RegExp(`^${data.timezone}$`, 'i') }).first();
            await opt.click({ timeout: 5000 });
            await this.page.waitForTimeout(500);
        }

        if (data.openingTime && data.closingTime) {
            this.logger.info(`Setting location practice hours: ${data.openingTime} - ${data.closingTime}`);
            for (let i = 0; i < 7; i++) {
                await this.locators.dayOpeningTime(i).fill(data.openingTime);
                await this.locators.dayClosingTime(i).fill(data.closingTime);
            }
        }

        this.logger.info('Location form filled');
    }

    async closeLocationForm() {
        this.logger.info('Closing Location form drawer');
        try {
            // Try multiple close button selectors
            const closeSelectors = [
                '[role="dialog"] button[aria-label*="close"]',
                '[role="dialog"] button[aria-label*="Close"]',
                'button:has-text("✕")',
                'button:has-text("×")',
                '[data-testid*="close"]',
                '.close-button'
            ];

            for (const selector of closeSelectors) {
                const closeButton = this.page.locator(selector).first();
                if (await closeButton.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await closeButton.click();
                    await this.page.waitForTimeout(800);
                    this.logger.info('Location form closed via close button');
                    return;
                }
            }

            // Fallback: Press Escape key
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(500);
            this.logger.info('Location form closed via Escape key');
        } catch (error) {
            this.logger.warn(`Could not close location form: ${error.message}`);
        }
    }

    // --- Admin Methods ---

    async clickAdminTab() {
        this.logger.info('Clicking on Admin tab');
        // Try strict match first, then relaxation
        const tab = this.page.locator('div, span, p').filter({ hasText: /^Admin$/i }).first();
        await tab.click();
        await this.page.waitForTimeout(2000);
    }

    async clickAddAdmin() {
        this.logger.info('Clicking Add Admin button');
        // Look for the specific Add Admin button (usually has an icon or specific class, but text is most reliable if unique)
        // Using 'Add Admin' partial match might be safer than strict if there's whitespace
        const btn = this.page.locator('div, button').filter({ hasText: 'Add Admin' }).last();
        await btn.scrollIntoViewIfNeeded();
        await btn.click();
        await this.page.waitForTimeout(1500);
    }

    async fillAdminForm(data) {
        this.logger.info('Filling Admin form');

        if (data.firstName) await this.fillText(this.locators.adminFirstName, data.firstName);
        if (data.lastName) await this.fillText(this.locators.adminLastName, data.lastName);
        if (data.email) await this.fillText(this.locators.adminEmail, data.email);

        // Gender
        if (data.gender) {
            this.logger.info(`Selecting gender: ${data.gender}`);
            await this.locators.adminGender.click();
            await this.page.waitForTimeout(500);
            // Gender options in MUI Select popover
            const opt = this.page.locator('li[role="option"]').filter({ hasText: new RegExp(`^${data.gender}$`, 'i') }).first();
            await opt.click();
        }

        // DOB
        if (data.dob) {
            this.logger.info(`Setting DOB: ${data.dob}`);
            // For MUI DatePicker, typing conventionally often requires MM/DD/YYYY format if it's a text input
            await this.locators.adminDob.click(); // Focus
            await this.locators.adminDob.fill(data.dob);
            await this.page.keyboard.press('Tab'); // Close picker or validate
        }

        if (data.cellPhone) await this.fillText(this.locators.adminCellPhone, data.cellPhone);
        if (data.workPhone) await this.fillText(this.locators.adminWorkPhone, data.workPhone);

        // Address
        if (data.address) {
            this.logger.info('Filling Admin Address');
            if (data.address.line1) await this.fillText(this.locators.adminAddressLine1, data.address.line1);
            if (data.address.city) await this.fillText(this.locators.adminCity, data.address.city);
            if (data.address.state) await this.fillText(this.locators.adminState, data.address.state);
            if (data.address.county) await this.fillText(this.locators.adminCounty, data.address.county);
            if (data.address.zipcode) await this.fillText(this.locators.adminZip, data.address.zipcode);
        }

        this.logger.info('Admin form filled');
    }

    async closeAdminForm() {
        this.logger.info('Closing Admin form drawer');
        await this.closeLocationForm(); // Reusing same close logic 
    }

    async closeAdminSuccessModal() {
        this.logger.info('Attempting to close admin success modal');
        try {
            const modalText = this.locators.adminSuccessModal;
            await modalText.waitFor({ state: 'visible', timeout: 30000 });
            await this.closeSuccessModal(); // Reuse generic OK clicker
            this.logger.info('Admin success modal closed');
        } catch (error) {
            this.logger.warn(`Failed to close admin success modal: ${error.message}`);
            await this.page.keyboard.press('Escape');
        }
    }


}

module.exports = CompanyManagementPage;
