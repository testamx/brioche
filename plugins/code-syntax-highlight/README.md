# 🥐 Brioche Editor: Code Syntax Highlight Plugin

> This is a plugin of [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor) to highlight code syntax.

[![npm version](https://img.shields.io/npm/v/brioche-editor-plugin-code-syntax-highlight.svg)](https://www.npmjs.com/package/brioche-editor-plugin-code-syntax-highlight)

![code-syntax-highlight](https://user-images.githubusercontent.com/37766175/121834103-de6c3d00-cd08-11eb-870f-6ff943f65f8b.png)

## 🚩 Table of Contents

- [Bundle File Structure](#-bundle-file-structure)
- [Usage npm](#-usage-npm)

## 📁 Bundle File Structure

### Serve with npm

### Files Distributed on npm

```
- node_modules/
  - brioche-editor-plugin-code-syntax-highlight/
      - dist/
        - toastui-editor-plugin-code-syntax-highlight-all.js
        - toastui-editor-plugin-code-syntax-highlight.js
        - toastui-editor-plugin-code-syntax-highlight.css
```

## 📦 Usage npm

To use the plugin, [`brioche-editor`](https://github.com/testamx/brioche/tree/master/apps/editor) must be installed.

> Ref. [Getting Started](https://github.com/testamx/brioche/blob/master/docs/en/getting-started.md)

### Install

```sh
$ npm install brioche-editor-plugin-code-syntax-highlight
```

### Import Plugin

Along with the plugin, the plugin's dependency style must be imported. 
The `code-syntax-highlight` plugin has [`prismjs`](https://prismjs.com/) as a dependency, and you need to add a CSS file of `prismjs`.

#### ES Modules

```js
import 'prismjs/themes/prism.css';
import 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css';

import codeSyntaxHighlight from 'brioche-editor-plugin-code-syntax-highlight';
```

#### CommonJS

```js
require('prismjs/themes/prism.css');
require('brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css');

const codeSyntaxHighlight = require('brioche-editor-plugin-code-syntax-highlight');
```

### Create Instance

When you set up a plugin function, you must set it with an option. The option has `highlighter`, and you need to import [`prismjs`](https://www.npmjs.com/package/prismjs) before creating an instance and set it to the value of that option.

The main bundle file of `prismjs` contains just several language pack it supports. So we provides the bundle file(`toastui-editor-plugin-code-syntax-highlight-all.js`) to import all languages you need in `prismjs`.

#### Basic

##### Import All Languages

```js
// ...
import 'prismjs/themes/prism.css';
import 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css';

import Editor from 'brioche-editor';
import codeSyntaxHighlight from 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight-all.js';

const editor = new Editor({
  // ...
  plugins: [codeSyntaxHighlight]
});
```

##### Import Only Languages ​​You Need

You need to import the language files you want to use in the code block and register them in the `prismjs` object. A list of available language files can be found [here](https://github.com/PrismJS/prism/tree/master/components).

```js
// ...
import 'prismjs/themes/prism.css';
import 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css';

// Step 1. Import prismjs
import Prism from 'prismjs';

// Step 2. Import language files of prismjs that you need
import 'prismjs/components/prism-clojure.js';

import Editor from 'brioche-editor';
import codeSyntaxHighlight from 'brioche-editor-plugin-code-syntax-highlight';

const editor = new Editor({
  // ...
  plugins: [[codeSyntaxHighlight, { highlighter: Prism }]]
});
```

#### With Viewer

As with creating an editor instance, you need to import `prismjs` and pass it to the `highlighter` option.

```js
// ...
import 'prismjs/themes/prism.css';
import 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css';

// Import prismjs
import Prism from 'prismjs';

import Viewer from 'brioche-editor/dist/toastui-editor-viewer';
import codeSyntaxHighlight from 'brioche-editor-plugin-code-syntax-highlight';

const viewer = new Viewer({
  // ...
  plugins: [[codeSyntaxHighlight, { highlighter: Prism }]]
});
```

or

```js
// ...
import 'prismjs/themes/prism.css';
import 'brioche-editor-plugin-code-syntax-highlight/dist/toastui-editor-plugin-code-syntax-highlight.css';

// Import prismjs
import Prism from 'prismjs';

import Editor from 'brioche-editor';
import codeSyntaxHighlight from 'brioche-editor-plugin-code-syntax-highlight';

const viewer = Editor.factory({
  // ...
  viewer: true,
  plugins: [[codeSyntaxHighlight, { highlighter: Prism }]]
});
```
