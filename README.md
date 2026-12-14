<p align="center"><img src="assets/brioche-logo.png" alt="Brioche" width="160"></p>

<h1 align="center">Brioche Editor</h1>

**The maintained, drop-in successor to [TOAST UI Editor](https://github.com/nhn/tui.editor).**
Markdown + WYSIWYG editor, GFM and CommonMark compliant, with security fixes, React 19 and Vue 3 support.

[![CI](https://github.com/testamx/brioche/actions/workflows/ci.yml/badge.svg)](https://github.com/testamx/brioche/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/brioche-editor.svg)](https://www.npmjs.com/package/brioche-editor)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

NHN archived TOAST UI Editor on 15 November 2026 and deprecated its npm packages, which were still downloaded **over 300,000 times a week**. The last release depends on a DOMPurify version with known advisories, its React wrapper targets React 17 and its Vue wrapper targets Vue 2, which reached end of life in 2023.

Brioche continues the project from its final commit, with its full history, under the same MIT license.

## Why switch

| | TOAST UI Editor 3.2.3 | **Brioche 3.3** |
|---|---|---|
| Maintained | ❌ archived | ✅ |
| `npm audit` on a fresh install | 1 high, 1 moderate | ✅ 0 vulnerabilities |
| HTML sanitizer | DOMPurify 2.x | DOMPurify 3.5 |
| React | 17 | 17, 18, 19 |
| Vue | 2 (end of life) | 3, with `v-model` |
| Usage statistics sent to Google Analytics | on by default | never |
| API, CSS classes, dist file names | — | unchanged |

## Migrating from TOAST UI Editor

Change the package name. That's it: the JavaScript API, the CSS class names (`toastui-editor-*`) and the file names inside `dist/` are the same, so your styles and code keep working.

```bash
npm uninstall @toast-ui/editor
npm install brioche-editor
```

```diff
- import Editor from '@toast-ui/editor';
- import '@toast-ui/editor/dist/toastui-editor.css';
+ import Editor from 'brioche-editor';
+ import 'brioche-editor/dist/toastui-editor.css';
```

React and Vue wrappers and plugins follow the same rule. See **[MIGRATING.md](MIGRATING.md)** for the full mapping and the few differences.

## Packages

| Package | Replaces | |
|---|---|---|
| [`brioche-editor`](apps/editor) | `@toast-ui/editor` | Editor and viewer |
| [`brioche-editor-react`](apps/react-editor) | `@toast-ui/react-editor` | React 17–19 wrapper |
| [`brioche-editor-vue`](apps/vue-editor) | `@toast-ui/vue-editor` | Vue 3 wrapper |
| [`brioche-editor-plugin-chart`](plugins/chart) | `@toast-ui/editor-plugin-chart` | Charts |
| [`brioche-editor-plugin-code-syntax-highlight`](plugins/code-syntax-highlight) | `@toast-ui/editor-plugin-code-syntax-highlight` | Code highlighting (Prism) |
| [`brioche-editor-plugin-color-syntax`](plugins/color-syntax) | `@toast-ui/editor-plugin-color-syntax` | Text color |
| [`brioche-editor-plugin-table-merged-cell`](plugins/table-merged-cell) | `@toast-ui/editor-plugin-table-merged-cell` | Merged table cells |
| [`brioche-editor-plugin-uml`](plugins/uml) | `@toast-ui/editor-plugin-uml` | PlantUML diagrams |

## Quick start

```js
import Editor from 'brioche-editor';
import 'brioche-editor/dist/toastui-editor.css';

const editor = new Editor({
  el: document.querySelector('#editor'),
  height: '500px',
  initialEditType: 'markdown',
  previewStyle: 'vertical',
});

editor.getMarkdown();
```

React:

```jsx
import { Editor } from 'brioche-editor-react';
import 'brioche-editor/dist/toastui-editor.css';

<Editor initialValue="hello" height="400px" onChange={() => {}} />;
```

Vue 3:

```vue
<script setup>
import { ref } from 'vue';
import { Editor } from 'brioche-editor-vue';
import 'brioche-editor/dist/toastui-editor.css';

const content = ref('# Hello');
</script>

<template>
  <Editor v-model="content" height="400px" />
</template>
```

## Roadmap

1. **Now: a safe drop-in.** Security updates, modern React and Vue, no tracking.
2. **Next: the backlog nobody fixed.** The archived repository still has the open issues users voted on; we work through the most requested ones.
3. **Then: new features**, such as an optional AI writing assistant (bring your own key), real-time collaboration and modern themes.

Ideas and bug reports are welcome in [Issues](https://github.com/testamx/brioche/issues).

## Development

```bash
npm install
npm run build:brioche   # builds the parser, the editor, wrappers and plugins in order
npm run test:all         # runs every test suite
```

## Credits and license

Brioche is a fork of TOAST UI Editor, created by the [NHN Cloud FE Development Lab](https://github.com/nhn). All credit for the original design and the years of work behind it goes to them. "TOAST UI" is a name of NHN Cloud; Brioche is not affiliated with or endorsed by NHN.

[MIT](LICENSE). Copyright NHN Cloud Corp. and Brioche contributors.
