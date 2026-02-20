/**
 * User Management Page Object
 * Page Object Model (POM) for Admin User Management page
 * Handles all interactions with the user management feature
 */

const BasePage = require('./BasePage');
const Logger = require('../utils/logger');

class UserManagementPage extends BasePage {
  constructor(page) {
    super(page);
    this.logger = new Logger();

    // Selectors for user management page elements
    this.selectors = {
      // Navigation and buttons - More flexible selectors
      addUserButton: 'button:text-is("Add User"), button:text-is("add"), button[title*="add"], button[title*="Add"]',
      saveButton: 'button[type="submit"]:has-text("Save"), button:has-text("Save"), button:text-is("Save")',
      updateButton: 'button[type="submit"]:has-text("Update"), button:has-text("Update"), button:text-is("Update")',
      cancelButton: 'button:has-text("Cancel"), [aria-label="Cancel"], button:text-is("Cancel")',

      // Form fields - User Information
      firstNameInput: 'input[name="firstName"]',
      lastNameInput: 'input[name="lastName"]',
      emailInput: 'input[name="email"]',
      phoneInput: 'input[name="phone"]',

      // Address fields
      addressLine1Input: 'input[name="address.line1"]',
      addressLine2Input: 'input[name="address.line2"]',
      cityInput: 'input[name="address.city"]',
      stateInput: 'input[name="address.state"]',
      countyInput: 'input[name="address.county"]',
      zipcodeInput: 'input[name="address.zipcode"]',

      // Role and Image
      roleSearchField: 'input[id="roleName"]',
      roleOption: '[role="option"]:not([id*="google"])',
      imageUploadButton: 'input[type="file"], button:has-text("Upload"), label:has-text("Upload")',

      // Drawer and modals
      drawerContainer: '[role="presentation"], .drawer, [class*="drawer"]',
      successModal: '[role="dialog"], .modal, [class*="modal"]',
      errorMessage: 'h5, .error, [role="alert"], [class*="error"]',

      // User list
      userTable: 'table, [role="table"]',
      userRow: 'tr',
      userEmail: 'td',
      editButton: 'button:has-text("Edit"), [aria-label="Edit"]',
      deleteButton: 'button:has-text("Delete"), [aria-label="Delete"]',
      searchInput: 'input[placeholder*="Search"]',

      // Search and filter
      searchBox: 'input[placeholder*="Search User"]',
    };
  }

  /**
   * Navigate to user management page
   * @param {string} baseUrl - Base URL of the application
   */
  async navigateToUserManagement(baseUrl) {
    const userManagementUrl = `${baseUrl}/admin/user`;
    this.logger.info(`Navigating to user management: ${userManagementUrl}`);
    await this.navigateTo(userManagementUrl);
    await this.waitForUserManagementPageToLoad();
  }

  /**
   * Wait for user management page to load
   */
  async waitForUserManagementPageToLoad() {
    this.logger.info('Waiting for user management page to load');
    await this.waitForElement(this.selectors.addUserButton, 10000);
    this.logger.info('User management page loaded successfully');
  }

  /**
   * Click add user button
   */
  async clickAddUserButton() {
    this.logger.info('Clicking add user button');
    await this.click(this.selectors.addUserButton);
    await this.waitForTime(1000); // Wait for drawer to open
  }

  /**
   * Enter first name
   * @param {string} firstName - First name value
   */
  async enterFirstName(firstName) {
    this.logger.info(`Entering first name: ${firstName}`);
    await this.fillText(this.selectors.firstNameInput, firstName);
  }

  /**
   * Enter last name
   * @param {string} lastName - Last name value
   */
  async enterLastName(lastName) {
    this.logger.info(`Entering last name: ${lastName}`);
    await this.fillText(this.selectors.lastNameInput, lastName);
  }

  /**
   * Enter email
   * @param {string} email - Email value
   */
  async enterEmail(email) {
    this.logger.info(`Entering email: ${email}`);
    await this.fillText(this.selectors.emailInput, email);
  }

  /**
   * Enter phone number
   * @param {string} phone - Phone number value
   */
  async enterPhone(phone) {
    this.logger.info(`Entering phone: ${phone}`);
    await this.fillText(this.selectors.phoneInput, phone);
  }

  /**
   * Enter address line 1
   * @param {string} address - Address line 1
   */
  async enterAddressLine1(address) {
    this.logger.info(`Entering address line 1: ${address}`);
    await this.fillText(this.selectors.addressLine1Input, address);
  }

  /**
   * Enter address line 2
   * @param {string} address - Address line 2
   */
  async enterAddressLine2(address) {
    this.logger.info(`Entering address line 2: ${address}`);
    await this.fillText(this.selectors.addressLine2Input, address);
  }

  /**
   * Enter city
   * @param {string} city - City name
   */
  async enterCity(city) {
    this.logger.info(`Entering city: ${city}`);
    await this.fillText(this.selectors.cityInput, city);
  }

  /**
   * Enter state
   * @param {string} state - State name
   */
  async enterState(state) {
    this.logger.info(`Entering state: ${state}`);
    await this.fillText(this.selectors.stateInput, state);
  }

  /**
   * Enter county
   * @param {string} county - County name
   */
  async enterCounty(county) {
    this.logger.info(`Entering county: ${county}`);
    await this.fillText(this.selectors.countyInput, county);
  }

  /**
   * Enter zipcode
   * @param {string} zipcode - Zipcode
   */
  async enterZipcode(zipcode) {
    this.logger.info(`Entering zipcode: ${zipcode}`);
    await this.fillText(this.selectors.zipcodeInput, zipcode);
  }

  /**
   * Select role from dropdown
   * @param {string} roleName - Role name to select
   */
  async selectRole(roleName) {
    this.logger.info(`Selecting role: ${roleName}`);
    // Click on role search field to open dropdown
    await this.click(this.selectors.roleSearchField);
    await this.waitForTime(500);

    // Type role name
    await this.fillText(this.selectors.roleSearchField, roleName);
    await this.waitForTime(1000);

    // Click on the role option - use exact text match and exclude google suggestions
    // Filter by text to be exact "Admin" instead of just containing it
    const roleOption = this.page.locator(this.selectors.roleOption).filter({ hasText: new RegExp(`^${roleName}$`, 'i') }).first();

    // If exact match not found, try a more flexible match but still avoiding google
    if (await roleOption.count() === 0) {
      this.logger.info(`Exact match for ${roleName} not found, trying partial match...`);
      await this.page.locator(this.selectors.roleOption).filter({ hasText: roleName }).first().click();
    } else {
      await roleOption.click();
    }

    this.logger.info(`Role selected: ${roleName}`);
  }

  /**
   * Enter all user information for creation
   * @param {object} userData - User data object
   */
  async fillUserForm(userData) {
    this.logger.info('Filling user form with data');

    if (userData.firstName) await this.enterFirstName(userData.firstName);
    if (userData.lastName) await this.enterLastName(userData.lastName);
    if (userData.email) await this.enterEmail(userData.email);
    if (userData.phone) await this.enterPhone(userData.phone);

    // Address information
    if (userData.address) {
      if (userData.address.line1) await this.enterAddressLine1(userData.address.line1);
      if (userData.address.line2) await this.enterAddressLine2(userData.address.line2);
      if (userData.address.city) await this.enterCity(userData.address.city);
      if (userData.address.state) await this.enterState(userData.address.state);
      if (userData.address.county) await this.enterCounty(userData.address.county);
      if (userData.address.zipcode) await this.enterZipcode(userData.address.zipcode);
    }

    // Role selection
    if (userData.role) {
      await this.selectRole(userData.role);
    }

    this.logger.info('User form filled successfully');
  }

  /**
   * Click save button
   */
  async clickSaveButton() {
    this.logger.info('Clicking save button');
    await this.click(this.selectors.saveButton);
    await this.waitForTime(2000);
  }

  /**
   * Click cancel button
   */
  async clickCancelButton() {
    this.logger.info('Clicking cancel button');
    await this.click(this.selectors.cancelButton);
  }

  /**
   * Create a new user
   * @param {object} userData - User data
   */
  async createUser(userData) {
    this.logger.info(`Creating user: ${userData.email}`);

    // Click add user button
    await this.clickAddUserButton();

    // Fill the form
    await this.fillUserForm(userData);

    // Click save
    await this.clickSaveButton();

    // Wait for success message
    await this.waitForTime(2000);
    this.logger.info('User created successfully');
  }

  /**
   * Search for user by email
   * @param {string} email - User email to search
   */
  async searchUser(email) {
    this.logger.info(`Searching for user: ${email}`);
    await this.fillText(this.selectors.searchBox, email);
    await this.waitForTime(1000);
  }

  /**
   * Check if user exists in table
   * @param {string} email - User email
   * @returns {Promise<boolean>} - True if user found
   */
  async userExists(email) {
    this.logger.info(`Checking if user exists: ${email}`);
    await this.searchUser(email);

    try {
      const userRow = await this.page.locator(`tr:has-text("${email}")`);
      const exists = await userRow.isVisible();
      this.logger.info(`User found: ${exists}`);
      return exists;
    } catch (error) {
      this.logger.error(`Error checking user existence: ${error.message}`);
      return false;
    }
  }

  /**
   * Edit user
   * @param {string} email - User email to edit
   */
  async editUser(email) {
    this.logger.info(`Editing user: ${email}`);
    await this.searchUser(email);

    const userRow = this.page.locator(`tr:has-text("${email}")`);
    const editButton = userRow.locator(this.selectors.editButton).first();
    await editButton.click();

    await this.waitForTime(1000);
    this.logger.info(`User edit form opened for: ${email}`);
  }

  /**
   * Delete user
   * @param {string} email - User email to delete
   */
  async deleteUser(email) {
    this.logger.info(`Deleting user: ${email}`);
    await this.searchUser(email);

    const userRow = this.page.locator(`tr:has-text("${email}")`);
    const deleteButton = userRow.locator(this.selectors.deleteButton).first();
    await deleteButton.click();

    this.logger.info(`Delete action initiated for: ${email}`);
  }

  /**
   * Get user details from table
   * @param {string} email - User email
   * @returns {Promise<object>} - User details
   */
  async getUserDetails(email) {
    this.logger.info(`Getting details for user: ${email}`);
    await this.searchUser(email);

    const userRow = this.page.locator(`tr:has-text("${email}")`);
    const cells = await userRow.locator('td').all();

    const details = {
      email: email,
      rowExists: true,
      cellCount: cells.length,
    };

    this.logger.info(`User details retrieved: ${JSON.stringify(details)}`);
    return details;
  }

  /**
   * Clear search
   */
  async clearSearch() {
    this.logger.info('Clearing search');
    const searchBox = this.page.locator(this.selectors.searchBox);
    await searchBox.clear();
    await this.waitForTime(500);
  }

  /**
   * Verify error message
   * @returns {Promise<boolean>} - True if error message exists
   */
  async hasErrorMessage() {
    this.logger.info('Checking for error message');
    try {
      const errorElement = this.page.locator(this.selectors.errorMessage);
      const exists = await errorElement.isVisible();
      this.logger.info(`Error message visible: ${exists}`);
      return exists;
    } catch (error) {
      this.logger.warn('Error checking for error message');
      return false;
    }
  }

  /**
   * Get error message text
   * @returns {Promise<string>} - Error message text
   */
  async getErrorMessage() {
    this.logger.info('Getting error message text');
    try {
      const errorElement = this.page.locator(this.selectors.errorMessage).first();
      const text = await errorElement.textContent();
      this.logger.info(`Error message: ${text}`);
      return text;
    } catch (error) {
      this.logger.error(`Error getting error message: ${error.message}`);
      return '';
    }
  }

  /**
   * Verify success modal
   * @returns {Promise<boolean>} - True if success modal exists
   */
  async hasSuccessModal() {
    this.logger.info('Checking for success modal');
    try {
      const modal = this.page.locator(this.selectors.successModal);
      const exists = await modal.isVisible();
      this.logger.info(`Success modal visible: ${exists}`);
      return exists;
    } catch (error) {
      this.logger.warn('Error checking for success modal');
      return false;
    }
  }

  /**
   * Close success modal if it exists
   */
  async closeSuccessModal() {
    this.logger.info('Attempting to close success modal');
    try {
      // Common modal close buttons
      const closeButton = this.page.locator('button:has-text("OK"), button:has-text("Close"), button:has-text("DONE"), [aria-label="Close"]').first();
      if (await closeButton.isVisible()) {
        await closeButton.click({ force: true });
        this.logger.info('Success modal closed via button');
      } else {
        await this.page.keyboard.press('Escape');
        this.logger.info('Success modal closed via Escape');
      }
      await this.waitForTime(2000);
    } catch (error) {
      this.logger.warn(`Failed to close success modal: ${error.message}`);
    }
  }
}

module.exports = UserManagementPage;
