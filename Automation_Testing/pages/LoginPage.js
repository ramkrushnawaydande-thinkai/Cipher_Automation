/**
 * Login Page Object
 * Page Object Model (POM) for Admin Login page
 * Handles all interactions with the login page
 */

const BasePage = require('./BasePage');
const Logger = require('../utils/logger');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.logger = new Logger();

    // Selectors for login page elements
    this.selectors = {
      emailInput: 'input[type="email"], input[name*="email"], input[placeholder*="email"], input[id*="email"]',
      passwordInput: 'input[type="password"], input[name*="password"], input[placeholder*="password"], input[id*="password"]',
      loginButton: 'button[type="submit"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Submit")',
      rememberMeCheckbox: 'input[type="checkbox"]',
      forgotPasswordLink: 'a:has-text("Forgot Password"), a:has-text("Forgot")',
      errorMessage: 'h5:has-text("Please enter"), h5:has-text("error"), [role="alert"], .error-message, [class*="error"]',
      successMessage: '.success-message, .notification-success',
      loadingSpinner: '.spinner, [data-testid="loading"], .loading',
      loginContainer: 'form, [role="form"], [class*="login"], [class*="auth"]',
      emailError: 'h5:has-text("Please enter valid email"), h5:has-text("email")',
      passwordError: 'h5:has-text("Password"), h5[id*="error"]',
    };
  }

  /**
   * Navigate to login page
   * @param {string} baseUrl - Base URL of the application
   */
  async navigateToLogin(baseUrl) {
    const loginUrl = `${baseUrl}/auth/login`;
    this.logger.info(`Navigating to login page: ${loginUrl}`);
    await this.navigateTo(loginUrl);
    await this.waitForLoginPageToLoad();
  }

  /**
   * Wait for login page to fully load
   */
  async waitForLoginPageToLoad() {
    this.logger.info('Waiting for login page to load');
    await this.waitForElement(this.selectors.loginContainer, 10000);
    this.logger.info('Login page loaded successfully');
  }

  /**
   * Enter email address
   * @param {string} email - Email to enter
   */
  async enterEmail(email) {
    this.logger.info(`Entering email: ${email}`);
    await this.fillText(this.selectors.emailInput, email);
  }

  /**
   * Enter password
   * @param {string} password - Password to enter
   */
  async enterPassword(password) {
    this.logger.info('Entering password');
    await this.fillText(this.selectors.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton() {
    this.logger.info('Clicking login button');
    await this.click(this.selectors.loginButton);
  }

  /**
   * Perform login action
   * @param {string} email - Email address
   * @param {string} password - Password
   */
  async login(email, password) {
    this.logger.info(`Performing login with email: ${email}`);
    
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();

    // Wait for navigation or error
    try {
      await this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 15000 });
      this.logger.info('Login successful - page navigated');
    } catch (error) {
      this.logger.warn('No navigation detected after login attempt');
    }
  }

  /**
   * Check if login failed with error message
   * @returns {Promise<boolean>} - True if error is displayed
   */
  async isLoginFailed() {
    this.logger.info('Checking if login failed');
    const errorExists = await this.elementExists(this.selectors.errorMessage);
    if (errorExists) {
      const errorText = await this.getText(this.selectors.errorMessage);
      this.logger.error(`Login error: ${errorText}`);
    }
    return errorExists;
  }

  /**
   * Get error message text
   * @returns {Promise<string>} - Error message text
   */
  async getErrorMessage() {
    this.logger.info('Getting error message');
    if (await this.elementExists(this.selectors.errorMessage)) {
      return await this.getText(this.selectors.errorMessage);
    }
    return '';
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword() {
    this.logger.info('Clicking forgot password link');
    await this.click(this.selectors.forgotPasswordLink);
  }

  /**
   * Check if remember me checkbox is visible
   * @returns {Promise<boolean>} - True if visible
   */
  async isRememberMeCheckboxVisible() {
    this.logger.info('Checking if remember me checkbox is visible');
    return await this.isElementVisible(this.selectors.rememberMeCheckbox);
  }

  /**
   * Click remember me checkbox
   */
  async clickRememberMeCheckbox() {
    this.logger.info('Clicking remember me checkbox');
    await this.click(this.selectors.rememberMeCheckbox);
  }

  /**
   * Check if email has error
   * @returns {Promise<boolean>} - True if error exists
   */
  async hasEmailError() {
    this.logger.info('Checking for email field error');
    return await this.elementExists(this.selectors.emailError);
  }

  /**
   * Check if password has error
   * @returns {Promise<boolean>} - True if error exists
   */
  async hasPasswordError() {
    this.logger.info('Checking for password field error');
    return await this.elementExists(this.selectors.passwordError);
  }

  /**
   * Get email error message
   * @returns {Promise<string>} - Email error text
   */
  async getEmailErrorMessage() {
    this.logger.info('Getting email error message');
    if (await this.elementExists(this.selectors.emailError)) {
      return await this.getText(this.selectors.emailError);
    }
    return '';
  }

  /**
   * Get password error message
   * @returns {Promise<string>} - Password error text
   */
  async getPasswordErrorMessage() {
    this.logger.info('Getting password error message');
    if (await this.elementExists(this.selectors.passwordError)) {
      return await this.getText(this.selectors.passwordError);
    }
    return '';
  }

  /**
   * Check if loading spinner is visible
   * @returns {Promise<boolean>} - True if loading
   */
  async isLoading() {
    this.logger.info('Checking if page is loading');
    return await this.isElementVisible(this.selectors.loadingSpinner);
  }

  /**
   * Wait for loading to complete
   */
  async waitForLoadingToComplete() {
    this.logger.info('Waiting for loading to complete');
    try {
      await this.waitForElementToBeHidden(this.selectors.loadingSpinner, 15000);
      this.logger.info('Loading completed');
    } catch (error) {
      this.logger.warn('Loading spinner not found or still visible');
    }
  }

  /**
   * Clear all input fields
   */
  async clearAllInputs() {
    this.logger.info('Clearing all input fields');
    await this.page.fill(this.selectors.emailInput, '');
    await this.page.fill(this.selectors.passwordInput, '');
  }

  /**
   * Verify login page is displayed
   * @returns {Promise<boolean>} - True if login page is visible
   */
  async isLoginPageVisible() {
    this.logger.info('Verifying login page is visible');
    const isVisible = await this.isElementVisible(this.selectors.loginContainer);
    return isVisible;
  }
}

module.exports = LoginPage;
