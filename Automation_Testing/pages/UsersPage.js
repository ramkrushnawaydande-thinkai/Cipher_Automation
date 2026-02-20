/**
 * Users Management Page Object
 * Example of an advanced page object with complex interactions
 * This serves as a template for creating other admin pages
 */

const BasePage = require('./BasePage');
const Logger = require('../utils/logger');

class UsersPage extends BasePage {
  constructor(page) {
    super(page);
    this.logger = new Logger();

    // Selectors for users management page
    this.selectors = {
      usersContainer: '.users-container, [data-testid="users-page"]',
      usersTable: 'table, [role="table"]',
      tableRows: 'tbody tr',
      addUserButton: 'button:has-text("Add User"), button[data-testid="add-user"]',
      editButton: 'button[aria-label*="edit"], button:has-text("Edit")',
      deleteButton: 'button[aria-label*="delete"], button:has-text("Delete")',
      searchInput: 'input[placeholder*="Search"], [data-testid="search-users"]',
      filterButton: 'button:has-text("Filter")',
      userEmail: 'td[data-column="email"]',
      userName: 'td[data-column="name"]',
      userRole: 'td[data-column="role"]',
      userStatus: 'td[data-column="status"]',
      pagination: '.pagination',
      noResults: '.no-results, [data-testid="no-results"]',
      confirmDeleteButton: 'button:has-text("Confirm"), button[aria-label="confirm"]',
      cancelButton: 'button:has-text("Cancel"), button[aria-label="cancel"]',
      loadingIndicator: '.loading, [data-testid="loading"]',
    };
  }

  /**
   * Navigate to Users page
   * @param {string} baseUrl - Base URL of the application
   */
  async navigateToUsersPage(baseUrl) {
    const usersUrl = `${baseUrl}/admin/users`;
    this.logger.info(`Navigating to Users page: ${usersUrl}`);
    await this.navigateTo(usersUrl);
    await this.waitForUsersPageToLoad();
  }

  /**
   * Wait for users page to load
   */
  async waitForUsersPageToLoad() {
    this.logger.info('Waiting for users page to load');
    await this.waitForElement(this.selectors.usersContainer, 10000);
    await this.waitForPageLoadComplete();
    this.logger.info('Users page loaded');
  }

  /**
   * Check if users page is visible
   * @returns {Promise<boolean>} - True if page is visible
   */
  async isUsersPageVisible() {
    return await this.isElementVisible(this.selectors.usersContainer);
  }

  /**
   * Get total number of users in table
   * @returns {Promise<number>} - Total users count
   */
  async getUsersCount() {
    this.logger.info('Getting users count');
    const count = await this.getElementCount(this.selectors.tableRows);
    this.logger.info(`Users count: ${count}`);
    return count;
  }

  /**
   * Search for a user by email
   * @param {string} email - Email to search for
   */
  async searchUser(email) {
    this.logger.info(`Searching for user: ${email}`);
    await this.fillText(this.selectors.searchInput, email);
    await this.waitForTime(500); // Wait for search results
    this.logger.info('Search completed');
  }

  /**
   * Click add user button
   */
  async clickAddUserButton() {
    this.logger.info('Clicking add user button');
    await this.click(this.selectors.addUserButton);
  }

  /**
   * Get user row by email
   * @param {string} email - User email
   * @returns {Promise<object>} - User row locator
   */
  async getUserRow(email) {
    this.logger.info(`Getting user row for: ${email}`);
    const row = this.page.locator(`tr:has-text("${email}")`);
    return row;
  }

  /**
   * Click edit for a specific user
   * @param {string} email - User email
   */
  async editUser(email) {
    this.logger.info(`Editing user: ${email}`);
    const userRow = await this.getUserRow(email);
    const editBtn = userRow.locator(this.selectors.editButton);
    await editBtn.click();
  }

  /**
   * Click delete for a specific user
   * @param {string} email - User email
   */
  async deleteUser(email) {
    this.logger.info(`Deleting user: ${email}`);
    const userRow = await this.getUserRow(email);
    const deleteBtn = userRow.locator(this.selectors.deleteButton);
    await deleteBtn.click();
  }

  /**
   * Confirm delete action
   */
  async confirmDelete() {
    this.logger.info('Confirming delete action');
    await this.click(this.selectors.confirmDeleteButton);
    await this.waitForTime(500); // Wait for deletion to complete
  }

  /**
   * Cancel delete action
   */
  async cancelDelete() {
    this.logger.info('Canceling delete action');
    await this.click(this.selectors.cancelButton);
  }

  /**
   * Get user details from table
   * @param {string} email - User email
   * @returns {Promise<object>} - User details
   */
  async getUserDetails(email) {
    this.logger.info(`Getting details for user: ${email}`);
    const userRow = await this.getUserRow(email);

    const details = {
      email: email,
      name: await userRow.locator(this.selectors.userName).textContent(),
      role: await userRow.locator(this.selectors.userRole).textContent(),
      status: await userRow.locator(this.selectors.userStatus).textContent(),
    };

    this.logger.info(`User details: ${JSON.stringify(details)}`);
    return details;
  }

  /**
   * Apply filter to users list
   * @param {string} filterType - Type of filter
   * @param {string} filterValue - Filter value
   */
  async applyFilter(filterType, filterValue) {
    this.logger.info(`Applying filter: ${filterType} = ${filterValue}`);
    await this.click(this.selectors.filterButton);
    await this.waitForTime(300);

    // Select filter from dropdown
    const filterSelector = `button:has-text("${filterType}")`;
    await this.click(filterSelector);

    // Select filter value
    const valueSelector = `option:has-text("${filterValue}")`;
    await this.selectDropdownOption(valueSelector, filterValue);
  }

  /**
   * Check if no results message is displayed
   * @returns {Promise<boolean>} - True if no results
   */
  async hasNoResults() {
    this.logger.info('Checking for no results message');
    return await this.elementExists(this.selectors.noResults);
  }

  /**
   * Get pagination info
   * @returns {Promise<string>} - Pagination text
   */
  async getPaginationInfo() {
    this.logger.info('Getting pagination info');
    return await this.getText(this.selectors.pagination);
  }

  /**
   * Navigate to next page in pagination
   */
  async goToNextPage() {
    this.logger.info('Going to next page');
    const nextButton = this.page.locator('button:has-text("Next")');
    await nextButton.click();
  }

  /**
   * Wait for page load to complete
   */
  async waitForPageLoadComplete() {
    this.logger.info('Waiting for page load to complete');
    try {
      await this.waitForElementToBeHidden(this.selectors.loadingIndicator, 10000);
    } catch (error) {
      this.logger.warn('Loading indicator not found');
    }
  }
}

module.exports = UsersPage;
