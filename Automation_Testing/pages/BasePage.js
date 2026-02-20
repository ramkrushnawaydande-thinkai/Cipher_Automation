/**
 * BasePage Class
 * Base class for all page objects - contains common methods and utilities
 * Implements Page Object Model (POM) pattern
 */

const { expect } = require('@playwright/test');
const Logger = require('../utils/logger');

class BasePage {
  constructor(page) {
    this.page = page;
    this.logger = new Logger();
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - The URL to navigate to
   */
  async navigateTo(url) {
    try {
      this.logger.info(`Navigating to: ${url}`);
      await this.page.goto(url, { waitUntil: 'networkidle' });
      this.logger.info('Navigation successful');
    } catch (error) {
      this.logger.error(`Navigation failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Click on an element
   * @param {string} selector - CSS selector for the element
   * @param {object} options - Optional Playwright click options
   */
  async click(selector, options = {}) {
    try {
      this.logger.info(`Clicking on element: ${selector}`);
      if (typeof selector === 'string') {
        await this.page.click(selector, options);
      } else {
        await selector.click(options);
      }
      this.logger.info('Click successful');
    } catch (error) {
      this.logger.error(`Click failed for selector ${selector}: ${error.message}`);
      await this.takeScreenshot(`click-failed-${Date.now()}`);
      throw error;
    }
  }

  /**
   * Fill input field with text
   * @param {string} selector - CSS selector for the input
   * @param {string} text - Text to fill
   * @param {boolean} clear - Whether to clear before typing
   */
  async fillText(selector, text, clear = true) {
    try {
      this.logger.info(`Filling text in: ${selector} with value: ${text}`);
      if (typeof selector === 'string') {
        if (clear) {
          await this.page.fill(selector, '');
        }
        await this.page.type(selector, text, { delay: 50 });
      } else {
        if (clear) {
          await selector.fill('');
        }
        await selector.type(text, { delay: 50 });
      }
      this.logger.info('Text fill successful');
    } catch (error) {
      this.logger.error(`Fill text failed for selector ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get text content from an element
   * @param {string} selector - CSS selector
   * @returns {Promise<string>} - The text content
   */
  async getText(selector) {
    try {
      this.logger.info(`Getting text from: ${selector}`);
      const text = (typeof selector === 'string')
        ? await this.page.textContent(selector)
        : await selector.textContent();
      this.logger.info(`Retrieved text: ${text}`);
      return text;
    } catch (error) {
      this.logger.error(`Get text failed for selector ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if element is visible
   * @param {string} selector - CSS selector
   * @returns {Promise<boolean>} - True if visible
   */
  async isElementVisible(selector) {
    try {
      this.logger.info(`Checking visibility of: ${selector}`);
      const isVisible = (typeof selector === 'string')
        ? await this.page.isVisible(selector)
        : await selector.isVisible();
      this.logger.info(`Element visible: ${isVisible}`);
      return isVisible;
    } catch (error) {
      this.logger.error(`Visibility check failed for selector ${selector}: ${error.message}`);
      return false;
    }
  }

  /**
   * Wait for element to appear
   * @param {string} selector - CSS selector
   * @param {number} timeout - Maximum wait time in ms
   */
  async waitForElement(selector, timeout = 10000) {
    try {
      this.logger.info(`Waiting for element: ${selector}`);
      if (typeof selector === 'string') {
        await this.page.waitForSelector(selector, { timeout });
      } else {
        await selector.waitFor({ state: 'visible', timeout });
      }
      this.logger.info('Element found');
    } catch (error) {
      this.logger.error(`Wait for element failed: ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get input value
   * @param {string} selector - CSS selector
   * @returns {Promise<string>} - The input value
   */
  async getInputValue(selector) {
    try {
      this.logger.info(`Getting input value from: ${selector}`);
      const value = (typeof selector === 'string')
        ? await this.page.inputValue(selector)
        : await selector.inputValue();
      this.logger.info(`Input value: ${value}`);
      return value;
    } catch (error) {
      this.logger.error(`Get input value failed for selector ${selector}: ${error.message}`);
      throw error;
    }
  }

  /**
   * Check if element exists
   * @param {string} selector - CSS selector
   * @returns {Promise<boolean>} - True if exists
   */
  async elementExists(selector) {
    try {
      const element = await this.page.$(selector);
      return element !== null;
    } catch (error) {
      this.logger.error(`Element existence check failed: ${error.message}`);
      return false;
    }
  }

  /**
   * Wait for element to be hidden
   * @param {string} selector - CSS selector
   * @param {number} timeout - Maximum wait time
   */
  async waitForElementToBeHidden(selector, timeout = 10000) {
    try {
      this.logger.info(`Waiting for element to be hidden: ${selector}`);
      await this.page.waitForSelector(selector, { state: 'hidden', timeout });
      this.logger.info('Element hidden');
    } catch (error) {
      this.logger.error(`Wait for element to be hidden failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get current page title
   * @returns {Promise<string>} - Page title
   */
  async getPageTitle() {
    try {
      const title = await this.page.title();
      this.logger.info(`Page title: ${title}`);
      return title;
    } catch (error) {
      this.logger.error(`Get page title failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Get current page URL
   * @returns {Promise<string>} - Current URL
   */
  async getCurrentUrl() {
    const url = this.page.url();
    this.logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Reload page
   */
  async reloadPage() {
    try {
      this.logger.info('Reloading page');
      await this.page.reload({ waitUntil: 'networkidle' });
      this.logger.info('Page reloaded successfully');
    } catch (error) {
      this.logger.error(`Page reload failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Handle alert and accept it
   * @returns {Promise<string>} - Alert message
   */
  async handleAlertAccept() {
    try {
      this.logger.info('Handling alert - Accept');
      let alertMessage = '';
      this.page.on('dialog', async (dialog) => {
        alertMessage = dialog.message();
        await dialog.accept();
      });
      return alertMessage;
    } catch (error) {
      this.logger.error(`Handle alert failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Select option from dropdown
   * @param {string} selector - CSS selector for select element
   * @param {string} value - Value to select
   */
  async selectDropdownOption(selector, value) {
    try {
      this.logger.info(`Selecting option: ${value} from dropdown: ${selector}`);
      await this.page.selectOption(selector, value);
      this.logger.info('Option selected successfully');
    } catch (error) {
      this.logger.error(`Select dropdown option failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Take screenshot
   * @param {string} filename - Filename for screenshot
   */
  async takeScreenshot(filename) {
    try {
      const timestamp = Date.now();
      const screenshotName = `${filename}-${timestamp}.png`;
      await this.page.screenshot({ path: `./reports/screenshots/${screenshotName}` });
      this.logger.info(`Screenshot taken: ${screenshotName}`);
    } catch (error) {
      this.logger.error(`Screenshot failed: ${error.message}`);
    }
  }

  /**
   * Scroll to element
   * @param {string} selector - CSS selector
   */
  async scrollToElement(selector) {
    try {
      this.logger.info(`Scrolling to element: ${selector}`);
      if (typeof selector === 'string') {
        await this.page.locator(selector).scrollIntoViewIfNeeded();
      } else {
        await selector.scrollIntoViewIfNeeded();
      }
      this.logger.info('Scroll successful');
    } catch (error) {
      this.logger.error(`Scroll to element failed: ${error.message}`);
      throw error;
    }
  }

  /**
   * Wait for a specific time
   * @param {number} milliseconds - Time to wait
   */
  async waitForTime(milliseconds) {
    this.logger.info(`Waiting for ${milliseconds}ms`);
    await this.page.waitForTimeout(milliseconds);
  }

  /**
   * Get element count
   * @param {string} selector - CSS selector
   * @returns {Promise<number>} - Number of elements found
   */
  async getElementCount(selector) {
    try {
      const count = (typeof selector === 'string')
        ? await this.page.locator(selector).count()
        : await selector.count();
      this.logger.info(`Element count for ${selector}: ${count}`);
      return count;
    } catch (error) {
      this.logger.error(`Get element count failed: ${error.message}`);
      return 0;
    }
  }

  /**
   * Close the page/browser
   */
  async closePage() {
    try {
      this.logger.info('Closing page');
      await this.page.close();
      this.logger.info('Page closed');
    } catch (error) {
      this.logger.error(`Close page failed: ${error.message}`);
      throw error;
    }
  }
}

module.exports = BasePage;
