import path from 'path';

const PLUGINS = ['chart', 'code-syntax-highlight', 'color-syntax', 'table-merged-cell', 'uml'];

describe('plugin package entry', () => {
  PLUGINS.forEach((plugin) => {
    it(`webpack output filename matches package.json "main" for ${plugin}`, () => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
      const pkg = require(`../../../../${plugin}/package.json`);
      // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
      const webpackConfig = require(`../../../../${plugin}/webpack.config.js`);
      const { output } = webpackConfig({ WEBPACK_BUILD: true });

      expect(path.posix.join('dist', output.filename)).toBe(pkg.main);
    });
  });
});
