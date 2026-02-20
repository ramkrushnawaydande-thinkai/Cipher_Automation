/**
 * Dashboard Page Object
 * Page Object Model (POM) for Admin Dashboard
 * Handles all interactions with the dashboard after login
 */

const BasePage = require('./BasePage');
const Logger = require('../utils/logger');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.logger = new Logger();

    // Selectors for dashboard page elements
    this.selectors = {
      dashboardContainer: 'main, [role="main"], [class*="dashboard"], [class*="container"], body > div:first-child',
      userMenu: 'button[aria-label="user menu"], [class*="user-menu"], button[aria-label*="account"], .avatar, [class*="profile"]',
      userProfile: '.profile-menu, [class*="profile"], [data-testid="user-profile"], [role="menu"]',
      logoutButton: 'button:has-text("Logout"), a:has-text("Logout"), button:has-text("Sign Out"), [class*="logout"]',
      mainContent: 'main, [role="main"], .content, [class*="main"]',
      sidebar: '.sidebar, nav[role="navigation"], aside, [class*="sidebar"], [class*="nav"]',
      header: 'header, [role="banner"], [class*="header"], nav',
      welcomeMessage: '.welcome, h1, h2, [class*="welcome"], [class*="greeting"]',
      navigationMenu: '.nav-menu, ul[role="menubar"], nav, [class*="menu"]',
      settingsButton: 'button:has-text("Settings"), a[href*="settings"], [class*="settings"]',
      notificationBell: '[class*="notification"], [class*="bell"], button[aria-label*="notification"]',
      notificationCount: '.notification-count, [class*="count"], [class*="badge"]',
      loadingSpinner: '.spinner, [class*="loading"], [class*="spinner"], [role="progressbar"]',
    };
  }

  /**
   * Wait for dashboard to load
   */
  async waitForDashboardToLoad() {
    this.logger.info('Waiting for dashboard to load');
    await this.waitForElement(this.selectors.dashboardContainer, 15000);
    this.logger.info('Dashboard loaded successfully');
  }

  /**
   * Check if dashboard is visible
   * @returns {Promise<boolean>} - True if dashboard is visible
   */
  async isDashboardVisible() {
    this.logger.info('Checking if dashboard is visible');
    return await this.isElementVisible(this.selectors.dashboardContainer);
  }

  /**
   * Get welcome message text
   * @returns {Promise<string>} - Welcome message
   */
  async getWelcomeMessage() {
    this.logger.info('Getting welcome message');
    return await this.getText(this.selectors.welcomeMessage);
  }

  /**
   * Click user menu
   */
  async clickUserMenu() {
    this.logger.info('Clicking user menu');
    await this.click(this.selectors.userMenu);
  }

  /**
   * Check if user menu is visible
   * @returns {Promise<boolean>} - True if menu is visible
   */
  async isUserMenuVisible() {
    this.logger.info('Checking if user menu is visible');
    return await this.isElementVisible(this.selectors.userProfile);
  }

  /**
   * Click logout button
   */
  async logout() {
    this.logger.info('Performing logout');
    await this.clickUserMenu();
    await this.waitForTime(500); // Wait for menu animation
    await this.click(this.selectors.logoutButton);
    
    try {
      await this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 });
      this.logger.info('Logout successful');
    } catch (error) {
      this.logger.warn('No navigation after logout');
    }
  }

  /**
   * Click settings button
   */
  async clickSettings() {
    this.logger.info('Clicking settings button');
    await this.click(this.selectors.settingsButton);
  }

  /**
   * Click notification bell
   */
  async clickNotificationBell() {
    this.logger.info('Clicking notification bell');
    await this.click(this.selectors.notificationBell);
  }

  /**
   * Get notification count
   * @returns {Promise<number>} - Number of notifications
   */
  async getNotificationCount() {
    this.logger.info('Getting notification count');
    try {
      const countText = await this.getText(this.selectors.notificationCount);
      return parseInt(countText) || 0;
    } catch (error) {
      this.logger.warn('Could not get notification count');
      return 0;
    }
  }

  /**
   * Check if sidebar is visible
   * @returns {Promise<boolean>} - True if sidebar is visible
   */
  async isSidebarVisible() {
    this.logger.info('Checking if sidebar is visible');
    return await this.isElementVisible(this.selectors.sidebar);
  }

  /**
   * Click navigation menu item by text
   * @param {string} menuText - Text of menu item to click
   */
  async clickNavigationMenu(menuText) {
    this.logger.info(`Clicking navigation menu: ${menuText}`);
    const menuSelector = `a:has-text("${menuText}"), button:has-text("${menuText}")`;
    await this.click(menuSelector);
  }

  /**
   * Wait for page load to complete
   */
  async waitForPageLoadComplete() {
    this.logger.info('Waiting for page load to complete');
    try {
      await this.waitForElementToBeHidden(this.selectors.loadingSpinner, 10000);
    } catch (error) {
      this.logger.warn('Loading spinner timeout');
    }
  }

  /**
   * Get current page title
   * @returns {Promise<string>} - Page title
   */
  async getDashboardTitle() {
    this.logger.info('Getting dashboard title');
    return await this.getPageTitle();
  }

  /**
   * Check if header is visible
   * @returns {Promise<boolean>} - True if header is visible
   */
  async isHeaderVisible() {
    this.logger.info('Checking if header is visible');
    return await this.isElementVisible(this.selectors.header);
  }

  /**
   * Get main content text
   * @returns {Promise<string>} - Main content text
   */
  async getMainContentText() {
    this.logger.info('Getting main content text');
    return await this.getText(this.selectors.mainContent);
  }
}

module.exports = DashboardPage;
