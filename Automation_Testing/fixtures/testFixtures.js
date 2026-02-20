/**
 * Playwright Test Fixtures
 * Reusable fixtures for setting up and tearing down tests
 */

const { chromium } = require('@playwright/test');
const { testConfig } = require('../config/testConfig');
const Logger = require('../utils/logger');

const logger = new Logger();

/**
 * Browser fixture
 * Creates and manages browser instance
 */
const browserFixture = async () => {
  const browser = await chromium.launch(testConfig.browser);
  logger.info('Browser launched');
  
  return {
    browser,
    async cleanup() {
      await browser.close();
      logger.info('Browser closed');
    }
  };
};

/**
 * Context fixture
 * Creates browser context with settings
 */
const contextFixture = async (browser) => {
  const context = await browser.newContext({
    viewport: testConfig.viewport,
    ignoreHTTPSErrors: true,
  });
  
  logger.info('Browser context created');
  
  return {
    context,
    async cleanup() {
      await context.close();
      logger.info('Browser context closed');
    }
  };
};

/**
 * Page fixture
 * Creates a new page instance
 */
const pageFixture = async (context) => {
  const page = await context.newPage();
  
  // Set timeouts
  page.setDefaultNavigationTimeout(testConfig.timeouts.navigation);
  page.setDefaultTimeout(testConfig.timeouts.long);
  
  logger.info('Page created');
  
  return {
    page,
    async cleanup() {
      await page.close();
      logger.info('Page closed');
    }
  };
};

/**
 * Create custom fixtures for tests
 */
const createFixtures = (test) => {
  test.beforeEach(async ({ page }) => {
    logger.info('Test started');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== 'passed') {
      const screenshotPath = `./reports/screenshots/${testInfo.title}-${Date.now()}.png`;
      await page.screenshot({ path: screenshotPath });
      logger.error(`Test failed: ${testInfo.title}. Screenshot: ${screenshotPath}`);
    }
    logger.info(`Test completed: ${testInfo.title} - ${testInfo.status}`);
  });
};

module.exports = {
  browserFixture,
  contextFixture,
  pageFixture,
  createFixtures,
};
