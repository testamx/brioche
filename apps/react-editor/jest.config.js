// eslint-disable-next-line @typescript-eslint/no-var-requires
const base = require('../../jest.base.config');

module.exports = {
  ...base,
  displayName: 'react-editor',
  testEnvironment: 'jsdom',
  testMatch: ['**/__test__/**/*.spec.tsx'],
  moduleFileExtensions: ['tsx', 'ts', 'js', 'json'],
  transform: { ...base.transform, '^.+\\.tsx?$': 'ts-jest' },
  // types are checked by `tsc` (npm run test:types); tests only need transpiling
  globals: { 'ts-jest': { isolatedModules: true } },
};
