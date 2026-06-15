const baseConfig = require('../jest.config.js');
module.exports = {
  ...baseConfig,
  testMatch: [
    '<rootDir>/src/**/*.test.ts'
  ],
};
