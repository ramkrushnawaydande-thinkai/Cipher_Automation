const { expect } = require('@playwright/test');

class MasterPage {
    constructor(page) {
        this.page = page;
        this.logger = {
            info: (msg) => console.log(`[INFO] MasterPage: ${msg}`),
            warn: (msg) => console.warn(`[WARN] MasterPage: ${msg}`),
            error: (msg) => console.error(`[ERROR] MasterPage: ${msg}`)
        };
    }

    async navigateToMaster() {
        this.logger.info('Navigating to Master section via sidebar');

        // Wait for any drawers or modals to be closed
        await this.page.waitForTimeout(1000);

        // Try to close any open drawers by clicking backdrop
        const backdrop = this.page.locator('[class*="MuiBackdrop"]').first();
        if (await backdrop.isVisible({ timeout: 2000 }).catch(() => false)) {
            await backdrop.click().catch(() => { });
            await this.page.waitForTimeout(500);
        }

        const masterLink = this.page
            .locator('li, a, span, div')
            .filter({ hasText: /^Master$/i })
            .first();

        try {
            if (await masterLink.isVisible({ timeout: 5000 }).catch(() => false)) {
                // Use force click to bypass any potential backdrop
                await masterLink.click({ force: true });
            } else {
                const base = this.page.url().split('/admin')[0];
                await this.page.goto(`${base}/admin/master/service-code`);
            }
        } catch (error) {
            this.logger.warn(`Click failed, using direct navigation: ${error.message}`);
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/service-code`);
        }

        await this.page.waitForTimeout(4000);
    }

    async navigateToServiceCode() {
        this.logger.info('Clicking Service Code sub-tab under Master');
        // Prefer clicking the tab anchor by href to avoid hitting the Data Catlog tab
        const anchor = this.page.locator("a[href='/admin/master/service-code']").first();
        if (await anchor.isVisible({ timeout: 5000 }).catch(() => false)) {
            await anchor.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/service-code`);
        }
        await this.page.waitForTimeout(3000);
    }

    async navigateToDiagnosisCode() {
        this.logger.info('Clicking Diagnosis Code sub-tab under Master');
        // The app uses a typo 'diagonsis' in the route; click the anchor by href to ensure correct tab
        const diagAnchor = this.page.locator("a[href='/admin/master/diagonsis-code']").first();
        try {
            if (await diagAnchor.isVisible({ timeout: 5000 }).catch(() => false)) {
                await diagAnchor.click({ force: true });
            } else {
                const base = this.page.url().split('/admin')[0];
                await this.page.goto(`${base}/admin/master/diagonsis-code`);
            }
        } catch (error) {
            this.logger.warn(`Navigation failed, trying direct URL: ${error.message}`);
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/diagonsis-code`);
        }
        // Wait longer for page to fully load after navigation
        await this.page.waitForTimeout(5000);
        await this.page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {
            this.logger.warn('Network not fully idle, but continuing');
        });
        await this.page.waitForTimeout(2000);
    }

    async navigateToLoincCode() {
        this.logger.info('Clicking LOINC Code sub-tab under Master');
        // Click the tab anchor by href to ensure correct tab under Master
        const loincAnchor = this.page.locator("a[href='/admin/master/loinc-code']").first();
        if (await loincAnchor.isVisible({ timeout: 5000 }).catch(() => false)) {
            await loincAnchor.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/loinc-code`);
        }
        await this.page.waitForTimeout(3000);
    }

    async navigateToDrugMaster() {
        this.logger.info('Clicking Drug Master sub-tab under Master');
        // Tab label is 'Drug Master' and route is '/admin/master/drug-master'
        const drugMasterTab = this.page.locator("//button[contains(text(), 'Drug Master')]").first();
        try {
            if (await drugMasterTab.isVisible({ timeout: 5000 }).catch(() => false)) {
                await drugMasterTab.click();
            } else {
                const base = this.page.url().split('/admin')[0];
                await this.page.goto(`${base}/admin/master/drug-master`);
            }
        } catch (error) {
            this.logger.warn(`Navigation failed, trying direct URL: ${error.message}`);
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/drug-master`);
        }
        await this.page.waitForTimeout(4000);
        await this.page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => { });
    }

    async clickAddDrugMaster() {
        this.logger.info('Clicking Add Drug Master button');
        const addBtn = this.page.getByText('Add Drug Master', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2500);
        this.logger.info('Add Drug Master drawer should now be open');
    }

    async fillDrugMasterForm(data) {
        this.logger.info('Filling Drug Master form');
        // medicineName
        if (data.medicineName) {
            this.logger.info(`Entering Medicine Name: ${data.medicineName}`);
            const nameInput = this.page.getByPlaceholder('Enter Medicine Name');
            await nameInput.fill(data.medicineName);
        }
        // medicineType
        if (data.medicineType) {
            this.logger.info(`Entering Medicine Type: ${data.medicineType}`);
            const typeInput = this.page.getByPlaceholder('Enter Medicine Type');
            await typeInput.fill(data.medicineType);
        }
        // recommendedDose
        if (data.recommendedDose) {
            const doseInput = this.page.getByPlaceholder('1-2-1');
            await doseInput.fill(data.recommendedDose);
        }
        // recommendedDuration
        if (data.recommendedDuration) {
            const durationInput = this.page.getByPlaceholder('Enter Duration');
            await durationInput.fill(data.recommendedDuration);
        }
        // recommendedWhen
        if (data.recommendedWhen) {
            const whenInput = this.page.getByPlaceholder('Enter Recommendable When');
            await whenInput.fill(data.recommendedWhen);
        }
        // recommendedWhere
        if (data.recommendedWhere) {
            const whereInput = this.page.getByPlaceholder('Enter Recommendable Where');
            await whereInput.fill(data.recommendedWhere);
        }
        // recommendedFrequency
        if (data.recommendedFrequency) {
            const freqInput = this.page.getByPlaceholder('Enter Recommendable Frequency');
            await freqInput.fill(data.recommendedFrequency);
        }
        // totalQuantity
        if (data.totalQuantity !== undefined) {
            const qtyInput = this.page.getByPlaceholder('Enter Total Quantity');
            await qtyInput.fill(String(data.totalQuantity));
        }
        // note
        if (data.note) {
            const noteInput = this.page.getByPlaceholder('Enter Notes');
            await noteInput.fill(data.note);
        }
        this.logger.info('Drug Master form filled successfully');
    }

    async clickSaveDrugMaster() {
        this.logger.info('Clicking Save for Drug Master');
        const saveBtn = this.page
            .locator('button[type="submit"], button')
            .filter({ hasText: /^Save$/i })
            .first();
        await saveBtn.scrollIntoViewIfNeeded();
        await saveBtn.click();
        await this.page.waitForTimeout(2000);
    }

    // ── Forms navigation and builder helpers ─────────────────────────────────
    async navigateToForms() {
        this.logger.info('Navigating to Master > Forms');
        const masterLink = this.page
            .locator('li, a, span, div')
            .filter({ hasText: /^Master$/i })
            .first();
        if (await masterLink.isVisible({ timeout: 5000 }).catch(() => false)) {
            await masterLink.click({ force: true });
            await this.page.waitForTimeout(800);
        }

        const formsAnchor = this.page.locator("a[href='/admin/master/forms']").first();
        if (await formsAnchor.isVisible({ timeout: 5000 }).catch(() => false)) {
            await formsAnchor.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/forms`);
        }
        await this.page.waitForLoadState('networkidle').catch(() => { });
        await this.page.waitForTimeout(1500);
        this.logger.info(`On URL: ${this.page.url()}`);
    }

    async clickAddForm() {
        this.logger.info('Clicking Add Form button');
        const addBtn = this.page.getByText('Add Form', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(1500);
        this.logger.info('Add Form dialog opened');
    }

    /**
     * Drag a builder component into the canvas area.
     * This uses best-effort selectors for react-formio builder elements.
     */
    async dragBuilderComponent(componentName) {
        this.logger.info(`Attempting to drag component: ${componentName}`);
        // Source: toolbox component item (try a few common selectors)
        const sourceSelectors = [
            `text=${componentName}`,
            `.formbuilder .builder-components :text-is("${componentName}")`,
            `.formbuilder .components [title*="${componentName}"]`,
        ];

        let source = null;
        for (const sel of sourceSelectors) {
            try {
                const loc = this.page.locator(sel).first();
                if (await loc.isVisible({ timeout: 1000 }).catch(() => false)) {
                    source = loc;
                    break;
                }
            } catch (e) {
                // ignore
            }
        }

        if (!source) {
            this.logger.warn(`Could not find source component for ${componentName}`);
            return false;
        }

        // Target: form builder canvas area
        const target = this.page.locator('.formbuilder, .formio-builder, .fb-editor').first();
        if (!(await target.isVisible({ timeout: 2000 }).catch(() => false))) {
            this.logger.warn('Form builder canvas not visible');
            return false;
        }

        try {
            // Perform drag and drop
            const srcBox = await source.boundingBox();
            const dstBox = await target.boundingBox();
            if (srcBox && dstBox) {
                await this.page.mouse.move(srcBox.x + srcBox.width / 2, srcBox.y + srcBox.height / 2);
                await this.page.mouse.down();
                await this.page.mouse.move(dstBox.x + dstBox.width / 2, dstBox.y + dstBox.height / 2, { steps: 10 });
                await this.page.mouse.up();
                await this.page.waitForTimeout(800);
                this.logger.info(`Dragged ${componentName} successfully`);
                return true;
            }
        } catch (error) {
            this.logger.warn(`Drag failed for ${componentName}: ${error.message}`);
        }
        return false;
    }

    async createPatientIntakeForm(formName = `Patient Intake ${Date.now()}`) {
        this.logger.info('Creating Patient Intake form');
        // Fill top form details
        const nameInput = this.page.getByPlaceholder('Enter Form Name');
        await nameInput.fill(formName);

        const typeSelect = this.page.locator('label:has-text("Form Type")').locator('..').locator('select, div[role="button"]').first();
        if (await typeSelect.isVisible({ timeout: 2000 }).catch(() => false)) {
            await typeSelect.click();
            // Pick a random available option from the dropdown
            const options = this.page.locator('[role="option"], #menu-formType li');
            const count = await options.count().catch(() => 0);
            if (count > 0) {
                const pick = Math.floor(Math.random() * Math.min(count, 2));
                await options.nth(pick).click({ force: true });
            } else {
                // fallback: click visible text option containing INTAKE
                const intakeOption = this.page.getByText('INTAKE_FORM', { exact: false }).first();
                if (await intakeOption.isVisible({ timeout: 1000 }).catch(() => false)) {
                    await intakeOption.click({ force: true });
                }
            }
            // close any lingering popover
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(300);
        }

        // Select a speciality if available
        const specialityInput = this.page.locator("input[placeholder='Enter Speciality'], input[name='specialityEntities']").first();
        if (await specialityInput.isVisible({ timeout: 1000 }).catch(() => false)) {
            await specialityInput.click();
            // pick first option
            const opt = this.page.locator('[role="option"]').first();
            if (await opt.isVisible({ timeout: 1000 }).catch(() => false)) {
                await opt.click({ force: true });
            }
        }

        // Add components via drag-and-drop (best-effort), dropping near the 'Submit' element if present
        const componentsToAdd = ['Text Field', 'Text Area', 'Select', 'Date / Time'];
        // find submit element in canvas to use as drop target
        let submitTarget = null;
        try {
            const submitEl = this.page.getByText('Submit').first();
            if (await submitEl.isVisible({ timeout: 1500 }).catch(() => false)) {
                submitTarget = await submitEl.boundingBox();
            }
        } catch (e) {
            submitTarget = null;
        }

        for (const comp of componentsToAdd) {
            // if we have a submit target, compute a drop point slightly to its left
            if (submitTarget) {
                // attempt to find source and perform manual mouse drag to specific drop point
                const added = await this.dragBuilderComponent(comp).catch(() => false);
                if (added) {
                    // try to click the recently added component area to open settings
                    const dx = Math.max(5, (submitTarget.x - 100));
                    const dy = submitTarget.y + submitTarget.height / 2;
                    await this.page.mouse.move(dx, dy);
                    await this.page.mouse.click(dx, dy, { button: 'left' });
                }
            } else {
                await this.dragBuilderComponent(comp).catch(() => { });
            }

            // Try to set a sensible label for the added field
            const fieldNames = {
                'Text Field': 'Patient Name',
                'Text Area': 'Medical History',
                'Select': 'Gender',
                'Date / Time': 'Date of Birth',
            };
            const desired = fieldNames[comp] || comp;
            // various possible label input selectors inside component edit pane
            const labelSelectors = [
                'input[placeholder="Label"]',
                'input[name="label"]',
                'input[aria-label="Label"]',
                'input[placeholder="Enter Label"]',
                'input[placeholder*="Label"]',
            ];
            for (const sel of labelSelectors) {
                try {
                    const locator = this.page.locator(sel).first();
                    if (await locator.isVisible({ timeout: 1200 }).catch(() => false)) {
                        await locator.fill(desired);
                        await this.page.keyboard.press('Tab');
                        await this.page.waitForTimeout(300);
                        break;
                    }
                } catch (e) {
                    // ignore
                }
            }
        }

        // Save the form
        // Ensure any popovers are closed before saving
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(400);
        const saveBtn = this.page.getByRole('button', { name: /Save Form|Save Form/i }).first();
        if (await saveBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
            await saveBtn.click({ force: true });
            await this.page.waitForTimeout(2000);
        } else {
            const submit = this.page.locator('button[type="submit"]').first();
            if (await submit.isVisible({ timeout: 2000 }).catch(() => false)) await submit.click({ force: true });
        }
        this.logger.info('Patient Intake form create attempted');
    }

    async clickAddServiceCode() {
        this.logger.info('Clicking Add Service Codes button');
        const addBtn = this.page.getByText('Add Service Codes', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });

        // Wait for drawer animation
        await this.page.waitForTimeout(2500);
        this.logger.info('Add Service Codes drawer should now be open');
    }

    async clickAddDiagnosisCode() {
        this.logger.info('Clicking Add Diagnosis Codes button');
        // Use the same simple approach that works for Service Code
        const addBtn = this.page.getByText('Add Diagnosis Codes', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2500);
        this.logger.info('Add Diagnosis Codes drawer should now be open');
    }

    async clickAddLoincCode() {
        this.logger.info('Clicking Add LOINC Codes button');
        // Use the same simple approach that works for Service Code
        const addBtn = this.page.getByText('Add LOINC Codes', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2500);
        this.logger.info('Add LOINC Codes drawer should now be open');
    }

    /**
     * Opens a MUI dropdown, counts the options, picks a random one, and clicks it.
     */
    async selectRandomMuiDropdown(dropdownLocator, dropdownName) {
        this.logger.info(`Selecting random option for ${dropdownName}`);
        await dropdownLocator.scrollIntoViewIfNeeded();
        await dropdownLocator.click();
        await this.page.waitForTimeout(1000); // wait for popover animation

        // All MUI options land in a presentation portal overlay
        const optionsList = this.page.locator('li[role="option"]');
        await optionsList.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => { });

        const count = await optionsList.count();
        if (count > 0) {
            const randomIndex = Math.floor(Math.random() * count);
            const selectedOption = optionsList.nth(randomIndex);
            const selectedText = await selectedOption.textContent();
            this.logger.info(`--> Selected "${selectedText}" for ${dropdownName}`);

            await selectedOption.click({ force: true });
        } else {
            this.logger.warn(`No options found for ${dropdownName}`);
            await this.page.keyboard.press('Escape');
        }

        // Clean up popover if it lingered
        const popover = this.page.locator('.MuiPopover-root');
        if (await popover.isVisible({ timeout: 1500 }).catch(() => false)) {
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(500);
        }
        await this.page.waitForTimeout(300);
    }

    /**
     * Opens a MUI dropdown, filters out excluded options, picks a random valid one.
     * @param {Locator} dropdownLocator
     * @param {string} dropdownName
     * @param {string[]} excludeTexts - substrings to exclude (case-insensitive)
     */
    async selectRandomMuiDropdownExcluding(dropdownLocator, dropdownName, excludeTexts = []) {
        this.logger.info(`Selecting random option for ${dropdownName} (excluding: ${excludeTexts.join(', ')})`);
        await dropdownLocator.scrollIntoViewIfNeeded();
        await dropdownLocator.click();
        await this.page.waitForTimeout(1000);

        const optionsList = this.page.locator('li[role="option"]');
        await optionsList.first().waitFor({ state: 'visible', timeout: 5000 }).catch(() => { });

        const count = await optionsList.count();
        if (count > 0) {
            // Collect valid (non-excluded) option indices
            const validIndices = [];
            for (let i = 0; i < count; i++) {
                const text = (await optionsList.nth(i).textContent() || '').trim();
                const isExcluded = excludeTexts.some(ex => text.toLowerCase().includes(ex.toLowerCase()));
                if (!isExcluded) validIndices.push(i);
            }

            if (validIndices.length > 0) {
                const idx = validIndices[Math.floor(Math.random() * validIndices.length)];
                const selectedOption = optionsList.nth(idx);
                const selectedText = await selectedOption.textContent();
                this.logger.info(`--> Selected "${selectedText}" for ${dropdownName}`);
                await selectedOption.click({ force: true });
            } else {
                // All excluded — just pick first
                this.logger.warn(`All options excluded for ${dropdownName}, picking first available`);
                await optionsList.first().click({ force: true });
            }
        } else {
            this.logger.warn(`No options found for ${dropdownName}`);
            await this.page.keyboard.press('Escape');
        }

        const popover = this.page.locator('.MuiPopover-root');
        if (await popover.isVisible({ timeout: 1500 }).catch(() => false)) {
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(500);
        }
        await this.page.waitForTimeout(300);
    }

    async fillText(locator, text) {
        if (!text) return;
        await locator.scrollIntoViewIfNeeded();
        await locator.clear();
        await locator.fill(text);
        await this.page.waitForTimeout(300);
    }

    async fillServiceCodeForm(data) {
        this.logger.info('Filling Service Code form');

        // 1. Type
        const typeDropdown = this.page
            .locator('[role="combobox"], [role="button"]')
            .filter({ hasText: /Billable|Non-Billable/i })
            .first();
        await this.selectRandomMuiDropdown(typeDropdown, 'Type');

        // 2. Service Category — skip Administrative
        const categoryDropdown = this.page
            .locator('[role="combobox"]')
            .filter({ hasText: /Select service category/i })
            .first();
        await this.selectRandomMuiDropdownExcluding(categoryDropdown, 'Service Category', ['Administrative', 'ADMINSTRATIVE']);

        // 3. Code  (InputBase placeholder="code", exactly 10 chars generated in test)
        if (data.code) {
            this.logger.info(`Entering Service Code: ${data.code}`);
            const codeInput = this.page.locator('input[placeholder="code"]').first();
            await this.fillText(codeInput, data.code);
        }

        // 4. Speciality (CustomAutoComplete)
        this.logger.info('Selecting all available Specialities from the dropdown');
        const specialityInput = this.page.locator("//input[@id='specialityEntities']");
        await specialityInput.scrollIntoViewIfNeeded();
        await specialityInput.click();
        await this.page.waitForTimeout(1000);

        // Click all checkboxes using provided xpaths
        for (let i = 0; i < 4; i++) {
            const checkbox = this.page.locator(`//li[@id='specialityEntities-option-${i}']//input[@type='checkbox']`);
            if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
                await checkbox.check({ force: true });
                await this.page.waitForTimeout(300);
            }
        }

        // Close the dropdown
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(500);

        // 5. Description (InputBase placeholder="description")
        if (data.description) {
            this.logger.info('Entering Description...');
            const descInput = this.page
                .locator('input[placeholder="description"], textarea[placeholder="description"]')
                .first();
            await this.fillText(descInput, data.description);
        }

        // 6. Calculation Type
        const calcDropdown = this.page
            .locator('[role="combobox"]')
            .filter({ hasText: /Select CalculationType/i })
            .first();
        await this.selectRandomMuiDropdown(calcDropdown, 'Calculation Type');

        // 7. Enforce Rate
        const enforceDropdown = this.page
            .locator('[role="combobox"]')
            .filter({ hasText: /Select Enforce/i })
            .first();
        await this.selectRandomMuiDropdown(enforceDropdown, 'Enforce Rate');

        this.logger.info('Service Code form filled successfully');
    }

    async fillDiagnosisCodeForm(data) {
        this.logger.info('Filling Diagnosis Code form');

        // 1. Code
        if (data.code) {
            this.logger.info(`Entering Diagnosis Code: ${data.code}`);
            const codeInput = this.page.getByPlaceholder('Enter Diagnosis Code');
            await codeInput.fill(data.code);
        }

        // 2. Description - use getByPlaceholder which works better with textarea elements
        if (data.description) {
            this.logger.info('Entering Description...');
            const descInput = this.page.getByPlaceholder('Enter Description').last();
            await descInput.fill(data.description);
        }

        this.logger.info('Diagnosis Code form filled successfully');
    }

    async fillLoincCodeForm(data) {
        this.logger.info('Filling LOINC Code form');

        // 1. Code
        if (data.code) {
            this.logger.info(`Entering LOINC Code: ${data.code}`);
            const codeInput = this.page.getByPlaceholder('Enter LOINC Code');
            await codeInput.fill(data.code);
        }

        // 2. Description - use getByPlaceholder which works better with textarea elements
        if (data.description) {
            this.logger.info('Entering Description...');
            const descInput = this.page.getByPlaceholder('Enter Description').last();
            await descInput.fill(data.description);
        }

        this.logger.info('LOINC Code form filled successfully');
    }

    async clickSaveServiceCode() {
        this.logger.info('Clicking Save for Service Code');
        const saveBtn = this.page
            .locator('button[type="submit"], button')
            .filter({ hasText: /^Save$/i })
            .first();
        await saveBtn.scrollIntoViewIfNeeded();
        await saveBtn.click();
        await this.page.waitForTimeout(2000);
    }

    async clickSaveDiagnosisCode() {
        this.logger.info('Clicking Save for Diagnosis Code');
        const saveBtn = this.page
            .locator('button[type="submit"], button')
            .filter({ hasText: /^Save$/i })
            .first();
        await saveBtn.scrollIntoViewIfNeeded();
        await saveBtn.click();
        await this.page.waitForTimeout(2000);
    }

    async clickSaveLoincCode() {
        this.logger.info('Clicking Save for LOINC Code');
        const saveBtn = this.page
            .locator('button[type="submit"], button')
            .filter({ hasText: /^Save$/i })
            .first();
        await saveBtn.scrollIntoViewIfNeeded();
        await saveBtn.click();
        await this.page.waitForTimeout(2000);
    }

    // ── Diagnosis Code navigation ─────────────────────────────────────────────
    async navigateToDiagnosisCode() {
        this.logger.info('Navigating to Master > Diagnosis Code');
        // Step 1: Ensure Master section is active
        const masterLink = this.page
            .locator('li, a, span, div')
            .filter({ hasText: /^Master$/i })
            .first();
        if (await masterLink.isVisible({ timeout: 5000 }).catch(() => false)) {
            await masterLink.click({ force: true });
            await this.page.waitForTimeout(1000);
        }
        // Step 2: Click the header tab using the provided XPath (note the frontend typo 'Diagonsis')
        const diagHeader = this.page.locator("//h4[normalize-space()='Diagonsis Code']").first();
        if (await diagHeader.isVisible({ timeout: 5000 }).catch(() => false)) {
            await diagHeader.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/diagonsis-code`);
        }
        await this.page.waitForLoadState('networkidle').catch(() => { });
        await this.page.waitForTimeout(2000);
        this.logger.info(`On URL: ${this.page.url()}`);
    }

    async clickAddDiagnosisCode() {
        this.logger.info('Clicking Add Diagnosis Codes button');
        // Exact text from frontend: "Add Diagnosis Codes" (with 's')
        const addBtn = this.page.getByText('Add Diagnosis Codes', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2000);
    }

    // ── LOINC Code navigation ─────────────────────────────────────────────────
    async navigateToLoincCode() {
        this.logger.info('Navigating to Master > LOINC Code');
        const masterLink = this.page
            .locator('li, a, span, div')
            .filter({ hasText: /^Master$/i })
            .first();
        if (await masterLink.isVisible({ timeout: 5000 }).catch(() => false)) {
            await masterLink.click({ force: true });
            await this.page.waitForTimeout(1000);
        }
        // Click the header tab using XPath
        const loincHeader = this.page.locator("//h4[normalize-space()='LOINC Code']").first();
        if (await loincHeader.isVisible({ timeout: 5000 }).catch(() => false)) {
            await loincHeader.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/loinc-code`);
        }
        await this.page.waitForLoadState('networkidle').catch(() => { });
        await this.page.waitForTimeout(2000);
        this.logger.info(`On URL: ${this.page.url()}`);
    }

    async clickAddLoincCode() {
        this.logger.info('Clicking Add LOINC Codes button');
        // Exact text from frontend: "Add LOINC Codes" (with 's')
        const addBtn = this.page.getByText('Add LOINC Codes', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2000);
    }

    // ── Drug Master navigation ────────────────────────────────────────────────
    async navigateToDrugMaster() {
        this.logger.info('Navigating to Master > Drug Master');
        const masterLink = this.page
            .locator('li, a, span, div')
            .filter({ hasText: /^Master$/i })
            .first();
        if (await masterLink.isVisible({ timeout: 5000 }).catch(() => false)) {
            await masterLink.click({ force: true });
            await this.page.waitForTimeout(1000);
        }
        // Click the header tab using XPath
        const drugHeader = this.page.locator("//h4[normalize-space()='Drug Master']").first();
        if (await drugHeader.isVisible({ timeout: 5000 }).catch(() => false)) {
            await drugHeader.click({ force: true });
        } else {
            const base = this.page.url().split('/admin')[0];
            await this.page.goto(`${base}/admin/master/drug-master`);
        }
        await this.page.waitForLoadState('networkidle').catch(() => { });
        await this.page.waitForTimeout(2000);
        this.logger.info(`On URL: ${this.page.url()}`);
    }

    async clickAddDrugMaster() {
        this.logger.info('Clicking Add Drug Master button');
        // Exact text from frontend: "Add Drug Master"
        const addBtn = this.page.getByText('Add Drug Master', { exact: true });
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click({ force: true });
        await this.page.waitForTimeout(2000);
    }

    async fillDrugMasterForm(data) {
        this.logger.info('Filling Drug Master form');

        // Medicine Name
        if (data.medicineName) {
            this.logger.info(`Entering Medicine Name: ${data.medicineName}`);
            const input = this.page.getByPlaceholder('Enter Medicine Name');
            await input.fill(data.medicineName);
        }

        // Medicine Type
        if (data.medicineType) {
            this.logger.info(`Entering Medicine Type: ${data.medicineType}`);
            const input = this.page.getByPlaceholder('Enter Medicine Type');
            await input.fill(data.medicineType);
        }

        // Recommendable Dose
        if (data.recommendedDose) {
            this.logger.info(`Entering Dose: ${data.recommendedDose}`);
            const input = this.page.getByPlaceholder('1-2-1');
            await input.fill(data.recommendedDose);
        }

        // Recommendable Duration
        if (data.recommendedDuration) {
            this.logger.info(`Entering Duration: ${data.recommendedDuration}`);
            const input = this.page.getByPlaceholder('Enter Duration');
            await input.fill(data.recommendedDuration);
        }

        // Recommendable When
        if (data.recommendedWhen) {
            this.logger.info(`Entering When: ${data.recommendedWhen}`);
            const input = this.page.getByPlaceholder('Enter Recommendable When');
            await input.fill(data.recommendedWhen);
        }

        // Recommendable Where
        if (data.recommendedWhere) {
            this.logger.info(`Entering Where: ${data.recommendedWhere}`);
            const input = this.page.getByPlaceholder('Enter Recommendable Where');
            await input.fill(data.recommendedWhere);
        }

        // Recommendable Frequency
        if (data.recommendedFrequency) {
            this.logger.info(`Entering Frequency: ${data.recommendedFrequency}`);
            const input = this.page.getByPlaceholder('Enter Recommendable Frequency');
            await input.fill(data.recommendedFrequency);
        }

        // Total Quantity
        if (data.totalQuantity) {
            this.logger.info(`Entering Total Quantity: ${data.totalQuantity}`);
            const input = this.page.getByPlaceholder('Enter Total Quantity');
            await input.fill(String(data.totalQuantity));
        }

        // Notes (optional)
        if (data.note) {
            this.logger.info('Entering Notes...');
            const input = this.page.getByPlaceholder('Enter Notes');
            await input.fill(data.note);
        }

        this.logger.info('Drug Master form filled successfully');
    }

    async clickSaveDrugMaster() {
        this.logger.info('Clicking Save for Drug Master');
        const saveBtn = this.page
            .locator('button[type="submit"], button')
            .filter({ hasText: /^Save$/i })
            .first();
        await saveBtn.scrollIntoViewIfNeeded();
        await saveBtn.click();
        await this.page.waitForTimeout(2000);
    }

    async closeSuccessModal() {
        this.logger.info('Closing success modal');
        const okBtn = this.page.getByRole('button', { name: /Okay/i }).first();
        if (await okBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
            await okBtn.click();
        } else {
            await this.page.keyboard.press('Escape');
        }

        // Wait for modal to be completely hidden
        await this.page.waitForTimeout(1500);
        const modal = this.page.locator('[role="presentation"]').first();
        await modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => { });
        await this.page.waitForTimeout(1000);
        this.logger.info('Success modal closed');
    }

}

module.exports = MasterPage;
