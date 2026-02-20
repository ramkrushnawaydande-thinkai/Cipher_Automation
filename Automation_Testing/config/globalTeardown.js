/**
 * Global Teardown
 * Runs once after all tests
 */

const Logger = require('../utils/logger');
const fs = require('fs');
const path = require('path');

const logger = new Logger();

async function generateTestReport() {
  const testResultsPath = './reports/test-results.json';
  
  if (fs.existsSync(testResultsPath)) {
    const testResults = JSON.parse(fs.readFileSync(testResultsPath, 'utf-8'));
    
    const totalTests = testResults.stats?.expected || 0;
    const passedTests = testResults.stats?.expected || 0;
    const failedTests = testResults.stats?.unexpected || 0;
    const skippedTests = testResults.stats?.skipped || 0;
    
    logger.info(`
========== TEST EXECUTION SUMMARY ==========
Total Tests: ${totalTests}
Passed: ${passedTests}
Failed: ${failedTests}
Skipped: ${skippedTests}
Success Rate: ${totalTests > 0 ? ((passedTests / totalTests) * 100).toFixed(2) : 0}%
========== TEST EXECUTION COMPLETED ==========
    `);
  }
}

async function globalTeardown() {
  logger.info('========== GLOBAL TEARDOWN STARTED ==========');
  
  try {
    await generateTestReport();
    logger.info('Test report generated');
  } catch (error) {
    logger.error(`Error generating report: ${error.message}`);
  }
  
  logger.info('========== GLOBAL TEARDOWN COMPLETED ==========');
}

module.exports = globalTeardown;
