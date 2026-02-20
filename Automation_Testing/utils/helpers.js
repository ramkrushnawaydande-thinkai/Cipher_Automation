/**
 * Test Utilities and Helper Functions
 * Common utilities used across tests
 */

const fs = require('fs');
const path = require('path');

/**
 * Read test data from JSON file
 * @param {string} filename - Filename in data folder
 * @returns {object} - Parsed JSON data
 */
function readTestData(filename) {
  const filepath = path.join(__dirname, '../data', filename);
  const data = fs.readFileSync(filepath, 'utf-8');
  return JSON.parse(data);
}

/**
 * Write test data to JSON file
 * @param {string} filename - Filename in data folder
 * @param {object} data - Data to write
 */
function writeTestData(filename, data) {
  const filepath = path.join(__dirname, '../data', filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

/**
 * Generate random email for testing
 * @param {string} domain - Email domain
 * @returns {string} - Random email
 */
function generateRandomEmail(domain = 'test.com') {
  const random = Math.random().toString(36).substring(2, 15);
  return `test_${random}@${domain}`;
}

/**
 * Generate random string
 * @param {number} length - Length of string
 * @returns {string} - Random string
 */
function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Delay execution
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise}
 */
function delay(ms = 1000) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry a function with exponential backoff
 * @param {function} fn - Function to retry
 * @param {number} maxRetries - Maximum retries
 * @param {number} delay - Initial delay
 * @returns {Promise} - Result of function
 */
async function retryWithBackoff(fn, maxRetries = 3, delayMs = 1000) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt === maxRetries - 1) {
        throw error;
      }
      await new Promise(resolve => setTimeout(resolve, delayMs * Math.pow(2, attempt)));
    }
  }
}

/**
 * Format date to string
 * @param {Date} date - Date object
 * @param {string} format - Format string (yyyy-MM-dd HH:mm:ss)
 * @returns {string} - Formatted date
 */
function formatDate(date = new Date(), format = 'yyyy-MM-dd HH:mm:ss') {
  const d = new Date(date);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  return format
    .replace('yyyy', year)
    .replace('MM', month)
    .replace('dd', day)
    .replace('HH', hours)
    .replace('mm', minutes)
    .replace('ss', seconds);
}

/**
 * Create directory if it doesn't exist
 * @param {string} dirPath - Directory path
 */
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

/**
 * Get current timestamp
 * @returns {string} - Current timestamp
 */
function getTimestamp() {
  return Date.now().toString();
}

/**
 * Compare two values
 * @param {*} actual - Actual value
 * @param {*} expected - Expected value
 * @returns {boolean} - True if equal
 */
function compareValues(actual, expected) {
  return actual === expected;
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Validation result with issues
 */
function validatePassword(password) {
  const issues = [];
  
  if (password.length < 8) issues.push('Password must be at least 8 characters long');
  if (!/[A-Z]/.test(password)) issues.push('Password must contain uppercase letter');
  if (!/[a-z]/.test(password)) issues.push('Password must contain lowercase letter');
  if (!/[0-9]/.test(password)) issues.push('Password must contain number');
  if (!/[!@#$%^&*]/.test(password)) issues.push('Password must contain special character');

  return {
    isValid: issues.length === 0,
    issues: issues
  };
}

/**
 * Extract URLs from text
 * @param {string} text - Text to search
 * @returns {array} - Array of URLs found
 */
function extractUrls(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
}

module.exports = {
  readTestData,
  writeTestData,
  generateRandomEmail,
  generateRandomString,
  delay,
  retryWithBackoff,
  formatDate,
  ensureDirectoryExists,
  getTimestamp,
  compareValues,
  isValidEmail,
  validatePassword,
  extractUrls,
};
