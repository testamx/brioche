# Changelog

All notable changes to Brioche. Versions refer to `brioche-editor`; wrappers and plugins are
released only when they change.

## 3.3.1 — 2026-12-14

Fixes for the most-voted open bugs of TOAST UI Editor.

- **WYSIWYG links**: when text is selected and you change the text in the link popup, the new
  text is used. Bold, italic and other marks of the selection are kept.
  (nhn/tui.editor#3260)
- **Tables**: a cell with text, a line break and a list no longer makes the whole table disappear
  when switching from Markdown to WYSIWYG. (nhn/tui.editor#2460)
- **Widgets**: `getMarkdown()` returns the same text in WYSIWYG and Markdown mode, without the
  internal `$$widgetN …$$` syntax. (nhn/tui.editor#2663)
- **Shadow DOM**: toolbar popups, dropdowns and the context menu work when the editor is inside a
  shadow root (Lit, Stencil, web components). (nhn/tui.editor#2575)
- **Bundlers**: no more "Failed to parse source map … purify" warnings in Create React App, Vite
  and webpack. (nhn/tui.editor#2137)
- **TypeScript**: the type declarations no longer import the repository-only path `@t/index`.
  (nhn/tui.editor#2662)
- **CSS**: `overflow-X` typo that esbuild reported as an unknown property. (nhn/tui.editor#2932)

Known issue: with `skipLibCheck: false`, the type declarations still report errors against the
current ProseMirror type packages. Most setups (Vite, Create React App, Next.js) use
`skipLibCheck: true` and are not affected. This will be fixed together with the TypeScript upgrade.

## 3.3.0 — 2026-12-14

First Brioche release, continuing TOAST UI Editor 3.2.3.

- Packages renamed to `brioche-editor`, `brioche-editor-react`, `brioche-editor-vue` and
  `brioche-editor-plugin-*`. API, CSS classes and dist file names are unchanged.
- DOMPurify 3.5: `npm audit` reports 0 vulnerabilities on a fresh install.
- Usage statistics are never sent, whatever the `usageStatistics` option says.
- React wrapper supports React 17, 18 and 19 and destroys the editor on unmount.
- Vue wrapper rewritten for Vue 3, with `v-model`.
- Minified CDN bundles published on npm, available from jsDelivr.
