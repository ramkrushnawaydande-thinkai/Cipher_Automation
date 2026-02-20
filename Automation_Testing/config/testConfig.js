/**
 * Test Configuration File
 * Centralized configuration for all environment and test settings
 */

const testConfig = {
  environments: {
    QA: {
      baseUrl: 'https://qa.admin.ciphertc.com',
      apiUrl: 'https://qa-api.ciphertc.com/api',
      browserHeadless: true,
      browserTimeout: 30000,
      navigationTimeout: 20000,
    },
    DEV: {
      baseUrl: 'http://localhost:3000',
      apiUrl: 'http://localhost:3001/api',
      browserHeadless: true,
      browserTimeout: 30000,
      navigationTimeout: 20000,
    },
    STAGING: {
      baseUrl: 'https://staging.admin.ciphertc.com',
      apiUrl: 'https://staging-api.ciphertc.com/api',
      browserHeadless: true,
      browserTimeout: 30000,
      navigationTimeout: 20000,
    },
  },

  browsers: {
    chromium: 'chromium',
    firefox: 'firefox',
    webkit: 'webkit',
  },

  // Default test credentials
  testUsers: {
    admin: {
      email: 'broad@mailinator.com',
      password: 'Pass@123',
      userType: 'admin',
    },
    provider: {
      email: 'provider@mailinator.com',
      password: 'Pass@123',
      userType: 'provider',
    },
  },

  // Playwright configuration
  browser: {
    headless: false,
    slowMo: 0, // Set to > 0 to slow down execution for debugging
    args: ['--disable-blink-features=AutomationControlled'],
  },

  // Wait timeouts
  timeouts: {
    short: 3000,
    medium: 5000,
    long: 10000,
    navigation: 20000,
    api: 30000,
  },

  // Retry configuration
  retries: {
    enabled: true,
    count: 2,
    delay: 1000,
  },

  // Screenshot configuration
  screenshots: {
    enabled: true,
    onFailure: true,
    path: './reports/screenshots',
  },

  // Video configuration
  video: {
    enabled: false,
    path: './reports/videos',
  },

  // Viewport settings
  viewport: {
    width: 1920,
    height: 1080,
  },

  // Report settings
  report: {
    path: './reports/html-report',
    format: 'html',
  },
};

// Get environment from process or default to QA
const getEnvironment = () => {
  const env = process.env.TEST_ENV || 'QA';
  return testConfig.environments[env] || testConfig.environments.QA;
};

module.exports = { testConfig, getEnvironment };
