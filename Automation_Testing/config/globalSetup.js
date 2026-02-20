/**
 * Global Setup
 * Runs once before all tests
 */

const Logger = require('../utils/logger');
const { ensureDirectoryExists } = require('../utils/helpers');

const logger = new Logger();

async function globalSetup() {
  logger.info('========== GLOBAL SETUP STARTED ==========');
  
  // Create necessary directories
  ensureDirectoryExists('./reports/screenshots');
  ensureDirectoryExists('./reports/videos');
  ensureDirectoryExists('./reports/logs');
  
  logger.info('All required directories created');
  logger.info('Test environment initialized');
  logger.info('========== GLOBAL SETUP COMPLETED ==========');
}

module.exports = globalSetup;
