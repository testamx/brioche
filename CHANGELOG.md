# Changelog

All notable changes to Brioche. Versions refer to `brioche-editor`; wrappers and plugins are
released only when they change.

## 3.4.0 — 2026-12-17

27 more bugs from the TOAST UI Editor tracker are fixed. Each one was reproduced on the old code,
and all but the German translation are now covered by a test or a CI check. 6 more were checked
and are already fixed.

### No more crashes or lost content

- **Table cell selection with Vite, Next.js and the CDN bundle**: selecting several cells threw
  "Class constructor Selection cannot be invoked without 'new'". The editor is now compiled to
  ES2015, and CI runs the built ESM bundle with the ESM ProseMirror to keep it that way.
  (nhn/tui.editor#3228, #2537, #3208)
- **Switching to WYSIWYG no longer fails** on HTML comments (also empty or containing a table),
  `<!DOCTYPE>`, unfinished tags such as `<p`, and HTML blocks indented by up to three spaces.
  These blocks are kept verbatim. (nhn/tui.editor#2795, #3115, #2971, #2172, #2749, #3217)
- **Tables**: `$$...$$` in a cell no longer drops the cell, and an inline tag such as `<sup>` no
  longer empties the whole document. (nhn/tui.editor#2924, #3095, #2390)
- **Markdown mode**: typing an indented fence such as two spaces and three backticks no longer
  breaks the editor. (nhn/tui.editor#2585, #2404)
- **Server-side rendering**: importing the editor in Next.js server code no longer throws
  "self is not defined". (nhn/tui.editor#2494)
- **Viewer with plugins**: a missing translation no longer throws, which broke the viewer with
  the color-syntax plugin. (nhn/tui.editor#3255)

### Text stays as you typed it

- A line starting with `-` no longer gets its commas and URL dots escaped.
  (nhn/tui.editor#2813, #3256)
- Backslashes survive switching modes: four stayed four, not three. (nhn/tui.editor#2546)
- `+ item`, `1) item` and `&amp;` typed as text no longer turn into a list or an `&`.

### API

- `setMarkdown()` emits one `change` event with the new value, also in WYSIWYG mode.
  (nhn/tui.editor#2769, #3205)
- Undo right after loading no longer empties the editor. (nhn/tui.editor#3266)
- `getHTML()` of an empty editor returns `''` instead of `'<p><br></p>'`, like
  `getMarkdown()`. (nhn/tui.editor#3236)

### TypeScript, accessibility, translations

- Types resolve with `moduleResolution: "bundler"` and `"node16"`, also for
  `brioche-editor/viewer`. (nhn/tui.editor#2985)
- `role` instead of the invalid `aria-role`, and an accessible name for the More button.
  (nhn/tui.editor#2632, #2784)
- German: Blockquote is "Blockzitat". (nhn/tui.editor#2881)

### Already fixed in Brioche

Checked against the current code and no longer reproducible: the XSS reports
nhn/tui.editor#1200, #1339 and #1199 (DOMPurify 3), `linkAttributes.target` in the viewer
(#2898), `**bold**?` turning into `<strong>` (#2802), and the list-in-table crash #2944
(fixed with #2460 in 3.3.1).

### Breaking changes

- `getHTML()` returns `''` for an empty editor (see above).
- Internet Explorer 11 is not supported. It already failed since TOAST UI Editor 3.2.0
  (nhn/tui.editor#3081, #2996).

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
