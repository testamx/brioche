# 🥐 Brioche Editor: UML Plugin

> This is a plugin of [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor) to render UML.

[![npm version](https://img.shields.io/npm/v/brioche-editor-plugin-uml.svg)](https://www.npmjs.com/package/brioche-editor-plugin-uml)

![uml](https://user-images.githubusercontent.com/37766175/121813437-01fe9b80-cca7-11eb-966b-598333c8ec14.png)

## 🚩 Table of Contents

- [Bundle File Structure](#-bundle-file-structure)
- [Usage npm](#-usage-npm)

## 📁 Bundle File Structure

### Files Distributed on npm

```
- node_modules/
  - brioche-editor-plugin-uml/
      - dist/
        - toastui-editor-plugin-uml.js
```

## 📦 Usage npm

To use the plugin, [`brioche-editor`](https://github.com/testamx/brioche/tree/master/apps/editor) must be installed.

> Ref. [Getting Started](https://github.com/testamx/brioche/blob/master/docs/en/getting-started.md)

### Install

```sh
$ npm install brioche-editor-plugin-uml
```

### Import Plugin

#### ES Modules

```js
import uml from 'brioche-editor-plugin-uml';
```

#### CommonJS

```js
const uml = require('brioche-editor-plugin-uml');
```

### Create Instance

#### Basic

```js
import Editor from 'brioche-editor';
import uml from 'brioche-editor-plugin-uml';

const editor = new Editor({
  // ...
  plugins: [uml]
});
```

#### With Viewer

```js
import Viewer from 'brioche-editor/dist/toustui-editor-viewer';
import uml from 'brioche-editor-plugin-uml';

const viewer = new Viewer({
  // ...
  plugins: [uml]
});
```

or

```js
import Editor from 'brioche-editor';
import uml from 'brioche-editor-plugin-uml';

const viewer = Editor.factory({
  // ...
  plugins: [uml],
  viewer: true
});
```
