# 🥐 Brioche Editor: Chart Plugin

> This is a plugin of [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor) to render chart.

[![npm version](https://img.shields.io/npm/v/brioche-editor-plugin-chart.svg)](https://www.npmjs.com/package/brioche-editor-plugin-chart)

![chart](https://user-images.githubusercontent.com/37766175/121808323-d8d41000-cc92-11eb-9117-b92a435c9b43.png)

## 🚩 Table of Contents

- [Bundle File Structure](#-bundle-file-structure)
- [Usage npm](#-usage-npm)

## 📁 Bundle File Structure

### Files Distributed on npm

```
- node_modules/
  - brioche-editor-plugin-chart/
      - dist/
        - toastui-editor-plugin-chart.js
```

## 📦 Usage npm

To use the plugin, [`brioche-editor`](https://github.com/testamx/brioche/tree/master/apps/editor) must be installed.

> Ref. [Getting Started](https://github.com/testamx/brioche/blob/master/docs/en/getting-started.md)

### Install

```sh
$ npm install brioche-editor-plugin-chart
```

### Import Plugin

Along with the plugin, the plugin's dependency style must be imported. The `chart` plugin has [TOAST UI Chart](https://github.com/nhn/tui.chart) as a dependency, and you need to add a CSS file of TOAST UI Chart.

#### ES Modules

```js
import '@toast-ui/chart/dist/toastui-chart.css';

import chart from 'brioche-editor-plugin-chart';
```

#### CommonJS

```js
require('@toast-ui/chart/dist/toastui-chart.css');

const chart = require('brioche-editor-plugin-chart');
```

### Create Instance

#### Basic

```js
// ...
import '@toast-ui/chart/dist/toastui-chart.css';

import Editor from 'brioche-editor';
import chart from 'brioche-editor-plugin-chart';

const editor = new Editor({
  // ...
  plugins: [chart]
});
```

#### With Viewer

```js
// ...
import '@toast-ui/chart/dist/toastui-chart.css';

import Viewer from 'brioche-editor/dist/toastui-editor-viewer';
import chart from 'brioche-editor-plugin-chart';

const viewer = new Viewer({
  // ...
  plugins: [chart]
});
```

or

```js
// ...
import '@toast-ui/chart/dist/toastui-chart.css';

import Editor from 'brioche-editor';
import chart from 'brioche-editor-plugin-chart';

const viewer = Editor.factory({
  // ...
  plugins: [chart],
  viewer: true
});
```
