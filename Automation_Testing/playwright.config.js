/**
 * Playwright Configuration
 * Global configuration for all tests
 */

const { defineConfig, devices } = require('@playwright/test');
const { testConfig, getEnvironment } = require('./config/testConfig');

const env = getEnvironment();

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.js',

  // Timeout settings
  timeout: 60000,
  expect: { timeout: 10000 },

  // Parallel execution
  fullyParallel: true,
  workers: process.env.CI ? 1 : 4,

  // Retries
  retries: process.env.CI ? testConfig.retries.count : 0,

  // Reporter configuration
  reporter: [
    ['html', { open: 'never', outputFolder: testConfig.report.path }],
    ['json', { outputFile: './reports/test-results.json' }],
    ['junit', { outputFile: './reports/junit-results.xml' }],
    ['list'],
  ],

  use: {
    // Base URL for all tests
    baseURL: env.baseUrl,

    // Viewport and device settings
    viewport: { width: testConfig.viewport.width, height: testConfig.viewport.height },

    // Browser settings
    headless: testConfig.browser.headless,
    slowMo: testConfig.browser.slowMo,
    args: testConfig.browser.args,

    // Screenshot and video
    screenshot: testConfig.screenshots.enabled ? 'only-on-failure' : 'off',
    video: testConfig.video.enabled ? 'retain-on-failure' : 'off',

    // Trace for debugging
    trace: 'on-first-retry',

    // Network settings
    ignoreHTTPSErrors: true,
  },

  // Browser configuration
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  // Global setup and teardown
  globalSetup: require.resolve('./config/globalSetup.js'),
  globalTeardown: require.resolve('./config/globalTeardown.js'),

  // Web server configuration (if needed)
  webServer: process.env.DEV_SERVER
    ? {
      command: 'npm start',
      port: 3000,
      timeout: 120000,
      reuseExistingServer: !process.env.CI,
    }
    : undefined,
});
