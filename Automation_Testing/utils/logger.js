/**
 * Logger Utility
 * Centralized logging for test execution
 */

const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logDir = './reports/logs';
    this.logFile = path.join(this.logDir, `test-${Date.now()}.log`);
    
    // Create logs directory if it doesn't exist
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Format log message with timestamp
   * @param {string} level - Log level (INFO, ERROR, WARN, DEBUG)
   * @param {string} message - Log message
   */
  formatMessage(level, message) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  /**
   * Write log to file and console
   * @param {string} level - Log level
   * @param {string} message - Log message
   */
  write(level, message) {
    const formattedMessage = this.formatMessage(level, message);
    
    // Write to file
    fs.appendFileSync(this.logFile, formattedMessage + '\n');
    
    // Write to console
    console.log(formattedMessage);
  }

  /**
   * Log info message
   * @param {string} message - Log message
   */
  info(message) {
    this.write('INFO', message);
  }

  /**
   * Log error message
   * @param {string} message - Log message
   */
  error(message) {
    this.write('ERROR', message);
  }

  /**
   * Log warning message
   * @param {string} message - Log message
   */
  warn(message) {
    this.write('WARN', message);
  }

  /**
   * Log debug message
   * @param {string} message - Log message
   */
  debug(message) {
    this.write('DEBUG', message);
  }

  /**
   * Log test result
   * @param {string} testName - Test name
   * @param {boolean} passed - Whether test passed
   * @param {string} message - Optional message
   */
  logTestResult(testName, passed, message = '') {
    const status = passed ? 'PASSED' : 'FAILED';
    const msg = `Test: ${testName} - ${status}${message ? ` - ${message}` : ''}`;
    this.write(status, msg);
  }

  /**
   * Get log file path
   */
  getLogFilePath() {
    return this.logFile;
  }
}

module.exports = Logger;
