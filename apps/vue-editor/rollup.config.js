import banner from 'rollup-plugin-banner';
import { version, author, license } from './package.json';

const bannerText = [
  'Brioche Editor : Vue 3 Wrapper',
  `@version ${version} | ${new Date().toDateString()}`,
  `@author ${author}`,
  `@license ${license}`,
].join('\n');

const external = ['vue', 'brioche-editor', 'brioche-editor/dist/toastui-editor-viewer'];

export default [
  {
    input: 'src/index.js',
    output: { file: 'dist/esm/index.js', format: 'es', sourcemap: false },
    plugins: [banner(bannerText)],
    external,
  },
  {
    input: 'src/index.js',
    output: { file: 'dist/toastui-vue-editor.js', format: 'cjs', exports: 'named', sourcemap: false },
    plugins: [banner(bannerText)],
    external,
  },
];
