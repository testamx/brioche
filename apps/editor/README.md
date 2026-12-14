# 🥐 Brioche Editor

[![npm](https://img.shields.io/npm/v/brioche-editor.svg)](https://www.npmjs.com/package/brioche-editor)

## 🚩 Table of Contents

- [Documents](#-documents)
- [Install](#-install)
- [Usage](#-usage)
- [Tutorials](#-tutorials)

> Brioche never sends usage statistics. TOAST UI Editor reported your host name to Google Analytics by default; that code is gone.

## 📙 Documents

- [Getting Started](https://github.com/testamx/brioche/blob/master/docs/en/getting-started.md)
- [APIs](https://nhn.github.io/tui.editor/latest/) (original TOAST UI Editor API reference; the API is unchanged)
- v3.0 Migration Guide
  - [English](https://github.com/testamx/brioche/blob/master/docs/v3.0-migration-guide.md)
  - [한국어](https://github.com/testamx/brioche/blob/master/docs/v3.0-migration-guide-ko.md)

Releases before the fork are on the [TOAST UI Editor releases page](https://github.com/nhn/tui.editor/releases).

## 💾 Install

Install Brioche Editor with npm, or load it from a CDN.

### Via Package Manager

Brioche Editor is published on [npm](https://www.npmjs.com/package/brioche-editor).

#### npm

```sh
$ npm install --save brioche-editor # Latest Version
$ npm install --save brioche-editor@<version> # Specific Version
```

### Via CDN

Every npm release is available on jsDelivr:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/brioche-editor@3/dist/cdn/toastui-editor.min.css" />
<script src="https://cdn.jsdelivr.net/npm/brioche-editor@3/dist/cdn/toastui-editor-all.min.js"></script>
```

If you load TOAST UI Editor from `uicdn.toast.com` today, switch to these URLs: the global name (`toastui.Editor`) is unchanged.

## 🔨 Usage

First, you need to add the container element where Brioche Editor (henceforth referred to as 'Editor') will be created.

```html
...
<body>
  <div id="editor"></div>
</body>
...
```

The editor can be used by creating an instance with the constructor function. To get the constructor function, you should import the module using one of the following ways depending on your environment.

### Using Module Format in Node Environment

- ES6 Modules

```javascript
import Editor from 'brioche-editor';
```

- CommonJS

```javascript
const Editor = require('brioche-editor');
```

### Using Namespace in Browser Environment

```javascript
const Editor = toastui.Editor;
```

Then, you need to add the CSS files needed for the Editor. Import CSS files in node environment, and add it to html file when using CDN.

### Using in Node Environment

```javascript
import 'brioche-editor/dist/toastui-editor.css'; // Editor's Style
```

### Default Options

- `height`: Height in string or auto ex) `300px` | `auto`
- `initialEditType`: Initial type to show `markdown` | `wysiwyg`
- `initialValue`: Initial value. Set Markdown string
- `previewStyle`: Preview style of Markdown mode `tab` | `vertical`
- `usageStatistics`: accepted for compatibility and ignored. Brioche never sends usage statistics.

Find out more options [here](https://nhn.github.io/tui.editor/latest/ToastUIEditor).

## 🦄 Tutorials

- [Viewer](https://github.com/testamx/brioche/blob/master/docs/en/viewer.md)
- [Plugins](https://github.com/testamx/brioche/blob/master/docs/en/plugin.md)
- [Internationalization (i18n)](https://github.com/testamx/brioche/blob/master/docs/en/i18n.md)
