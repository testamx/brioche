# Migrating from TOAST UI Editor to Brioche

Brioche continues TOAST UI Editor 3.2.3 from its final commit. The JavaScript API, the CSS class names (`toastui-editor-*`), the global name for script tags (`toastui.Editor`) and the file names inside `dist/` did not change. For most projects, migrating means replacing package names.

## 1. Replace the packages

| TOAST UI | Brioche |
|---|---|
| `@toast-ui/editor` | `brioche-editor` |
| `@toast-ui/react-editor` | `brioche-editor-react` |
| `@toast-ui/vue-editor` | `brioche-editor-vue` |
| `@toast-ui/editor-plugin-chart` | `brioche-editor-plugin-chart` |
| `@toast-ui/editor-plugin-code-syntax-highlight` | `brioche-editor-plugin-code-syntax-highlight` |
| `@toast-ui/editor-plugin-color-syntax` | `brioche-editor-plugin-color-syntax` |
| `@toast-ui/editor-plugin-table-merged-cell` | `brioche-editor-plugin-table-merged-cell` |
| `@toast-ui/editor-plugin-uml` | `brioche-editor-plugin-uml` |

```bash
npm uninstall @toast-ui/editor @toast-ui/react-editor
npm install brioche-editor brioche-editor-react
```

## 2. Update the imports

Search and replace across your code base. Order matters: replace the plugin and wrapper names before the plain editor name.

| Find | Replace with |
|---|---|
| `@toast-ui/editor-plugin-` | `brioche-editor-plugin-` |
| `@toast-ui/react-editor` | `brioche-editor-react` |
| `@toast-ui/vue-editor` | `brioche-editor-vue` |
| `@toast-ui/editor` | `brioche-editor` |

On macOS or Linux, from your project root (review the diff before committing):

```bash
grep -rlE "@toast-ui/(editor|react-editor|vue-editor)" src \
  | xargs sed -i.bak -E \
    -e 's#@toast-ui/editor-plugin-#brioche-editor-plugin-#g' \
    -e 's#@toast-ui/react-editor#brioche-editor-react#g' \
    -e 's#@toast-ui/vue-editor#brioche-editor-vue#g' \
    -e 's#@toast-ui/editor#brioche-editor#g'
```

## 3. Script tags (CDN)

Replace `uicdn.toast.com` with jsDelivr. The global `toastui.Editor` is the same.

```diff
- <link rel="stylesheet" href="https://uicdn.toast.com/editor/latest/toastui-editor.min.css" />
- <script src="https://uicdn.toast.com/editor/latest/toastui-editor-all.min.js"></script>
+ <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/brioche-editor@3/dist/cdn/toastui-editor.min.css" />
+ <script src="https://cdn.jsdelivr.net/npm/brioche-editor@3/dist/cdn/toastui-editor-all.min.js"></script>
```

## What is different

- **Usage statistics are never sent.** `usageStatistics` is still accepted but ignored.
- **DOMPurify 3.5** sanitizes HTML. Output is the same, except attributes keep their original order (`<a href target>` instead of `<a target href>`). If you compare HTML strings in tests, compare them as DOM or sort attributes.
- **React wrapper**: works with React 17, 18 and 19, and destroys the editor when the component unmounts.
- **Vue wrapper**: requires Vue 3. Same component names, props, events and `invoke()`; adds `v-model` and `getInstance()`. If you are still on Vue 2, keep `@toast-ui/vue-editor` until you migrate Vue, or use `brioche-editor` directly.

Something broke after migrating? [Open an issue](https://github.com/testamx/brioche/issues/new): migration problems are the highest priority right now.
