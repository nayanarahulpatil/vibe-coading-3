module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.tsx?$': 'ts-jest',
  },
  testMatch: [
    '<rootDir>/frontend/src/**/*.test.ts',
    '<rootDir>/tests/**/*.test.ts'
  ],
};
