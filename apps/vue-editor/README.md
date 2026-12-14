# 🥐 Brioche Editor for Vue 3

> Vue 3 component wrapping [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor), the maintained successor to TOAST UI Editor.

[![npm version](https://img.shields.io/npm/v/brioche-editor-vue.svg)](https://www.npmjs.com/package/brioche-editor-vue)

It keeps the component names, props, events, `invoke()` and `getRootElement()` of `@toast-ui/vue-editor`, and adds `v-model` and `getInstance()`. Vue 2 is not supported (it reached end of life in 2023).

## Install

```sh
npm install brioche-editor-vue brioche-editor
```

## Editor

```vue
<script setup>
import { ref } from 'vue';
import { Editor } from 'brioche-editor-vue';
import 'brioche-editor/dist/toastui-editor.css';

const content = ref('# Hello Brioche');
const editorRef = ref(null);

function toHTML() {
  return editorRef.value.invoke('getHTML');
}
</script>

<template>
  <Editor
    ref="editorRef"
    v-model="content"
    height="500px"
    initial-edit-type="markdown"
    preview-style="vertical"
    :options="{ hideModeSwitch: false }"
    @change="() => {}"
  />
</template>
```

### Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `modelValue` (`v-model`) | `string` | — | Markdown content, kept in sync both ways |
| `initialValue` | `string` | `''` | Ignored when `v-model` is used |
| `initialEditType` | `'markdown' \| 'wysiwyg'` | `'markdown'` | |
| `previewStyle` | `'tab' \| 'vertical'` | `'vertical'` | Reactive |
| `height` | `string` | `'300px'` | Reactive |
| `options` | `object` | `{}` | Any other [editor option](https://github.com/testamx/brioche/tree/master/apps/editor#-usage) |

### Events

`load`, `change`, `caretChange`, `focus`, `blur`, `keydown`, `keyup`, `beforePreviewRender`, `beforeConvertWysiwygToMarkdown`, plus `update:modelValue`.

### Methods (via template ref)

- `invoke(methodName, ...args)`: calls any editor method, e.g. `invoke('getHTML')`
- `getInstance()`: the editor instance
- `getRootElement()`: the root DOM element

## Viewer

```vue
<script setup>
import { Viewer } from 'brioche-editor-vue';
import 'brioche-editor/dist/toastui-editor-viewer.css';
</script>

<template>
  <Viewer initial-value="# Read only" height="300px" />
</template>
```

## Migrating from `@toast-ui/vue-editor`

```diff
- import '@toast-ui/editor/dist/toastui-editor.css';
- import { Editor } from '@toast-ui/vue-editor';
+ import 'brioche-editor/dist/toastui-editor.css';
+ import { Editor } from 'brioche-editor-vue';
```

The `destroyed` hook became `onBeforeUnmount`: the editor is cleaned up automatically when the component unmounts.

## License

[MIT](https://github.com/testamx/brioche/blob/master/LICENSE)
