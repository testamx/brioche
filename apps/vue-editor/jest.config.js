// eslint-disable-next-line @typescript-eslint/no-var-requires
const base = require('../../jest.base.config');

module.exports = {
  ...base,
  displayName: 'vue-editor',
  testEnvironment: 'jsdom',
  testMatch: ['**/__test__/**/*.spec.js'],
};
