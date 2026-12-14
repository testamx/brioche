# 🥐 Brioche Editor: Table Merged Cell Plugin

> This is a plugin of [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor) to merge table columns.

[![npm version](https://img.shields.io/npm/v/brioche-editor-plugin-table-merged-cell.svg)](https://www.npmjs.com/package/brioche-editor-plugin-table-merged-cell)

![table-merged-cell](https://user-images.githubusercontent.com/37766175/121814008-c0232480-cca9-11eb-8611-7ccc0fe8707f.png)

## 🚩 Table of Contents

- [Bundle File Structure](#-bundle-file-structure)
- [Usage npm](#-usage-npm)

## 📁 Bundle File Structure

### Files Distributed on npm

```
- node_modules/
  - brioche-editor-plugin-table-merged-cell/
      - dist/
        - toastui-editor-plugin-table-merged-cell.js
        - toastui-editor-plugin-table-merged-cell.css
```

## 📦 Usage npm

To use the plugin, [`brioche-editor`](https://github.com/testamx/brioche/tree/master/apps/editor) must be installed.

> Ref. [Getting Started](https://github.com/testamx/brioche/blob/master/docs/en/getting-started.md)

### Install

```sh
$ npm install brioche-editor-plugin-table-merged-cell
```

### Import Plugin

#### ES Modules

```js
import 'brioche-editor-plugin-table-merged-cell/dist/toastui-editor-plugin-table-merged-cell.css';

import tableMergedCell from 'brioche-editor-plugin-table-merged-cell';
```

#### CommonJS

```js
require('brioche-editor-plugin-table-merged-cell/dist/toastui-editor-plugin-table-merged-cell.css');

const tableMergedCell = require('brioche-editor-plugin-table-merged-cell');
```

### Create Instance

#### Basic

```js
import 'brioche-editor-plugin-table-merged-cell/dist/toastui-editor-plugin-table-merged-cell.css';

import Editor from 'brioche-editor';
import tableMergedCell from 'brioche-editor-plugin-table-merged-cell';

const editor = new Editor({
  // ...
  plugins: [tableMergedCell]
});
```

#### With Viewer

```js
import 'brioche-editor-plugin-table-merged-cell/dist/toastui-editor-plugin-table-merged-cell.css';

import Viewer from 'brioche-editor/dist/toastui-editor-viewer';
import tableMergedCell from 'brioche-editor-plugin-table-merged-cell';

const viewer = new Viewer({
  // ...
  plugins: [tableMergedCell]
});
```

or

```js
import 'brioche-editor-plugin-table-merged-cell/dist/toastui-editor-plugin-table-merged-cell.css';

import Editor from 'brioche-editor';
import tableMergedCell from 'brioche-editor-plugin-table-merged-cell';

const viewer = Editor.factory({
  // ...
  plugins: [tableMergedCell],
  viewer: true
});
```
