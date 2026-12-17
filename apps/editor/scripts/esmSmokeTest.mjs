/* eslint-env node, es2020 */
/* eslint-disable no-console */
// Loads the built ESM bundle the way Vite or Next.js do: with the ESM builds of ProseMirror,
// which use native classes. Jest can't catch these bugs because it loads ProseMirror's CommonJS
// build, which is compiled to ES5.
//
// Checks that selecting several table cells works. With an ES5 build, CellSelection called the
// native Selection class without `new` and threw (nhn/tui.editor#3228, #2537, #3208).
//
// Usage: node apps/editor/scripts/esmSmokeTest.mjs [package dir]   (after `npm run build -w brioche-editor`)
import { JSDOM, VirtualConsole } from 'jsdom';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const editorDir = path.resolve(
  process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
);
// jsdom's own "not implemented" messages (layout, computed pseudo styles) are not ours
const virtualConsole = new VirtualConsole();
const { window } = new JSDOM('<!doctype html><div id="el"></div>', {
  pretendToBeVisual: true,
  virtualConsole,
});
const errors = [];

// errors thrown in event listeners, e.g. by CellSelection
virtualConsole.on('jsdomError', (error) => {
  if (!/Not implemented/.test(error.message)) {
    errors.push(error.detail || error);
  }
});
// jsdom has no layout: ProseMirror only needs these to exist
const noop = () => null;

window.document.createRange = () => {
  return {
    setStart: noop,
    setEnd: noop,
    getClientRects: () => [],
    getBoundingClientRect: () => {
      return {};
    },
    commonAncestorContainer: window.document.body,
  };
};

const globals = [
  'window',
  'document',
  'navigator',
  'self',
  'location',
  'Node',
  'Element',
  'HTMLElement',
  'Text',
  'DocumentFragment',
  'DOMParser',
  'MutationObserver',
  'Event',
  'MouseEvent',
  'KeyboardEvent',
  'CustomEvent',
  'NodeFilter',
  'getComputedStyle',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'getSelection',
  'innerHeight',
  'innerWidth',
  'scrollX',
  'scrollY',
  'pageXOffset',
  'pageYOffset',
];

globals.forEach((name) => {
  const value = name === 'window' || name === 'self' ? window : window[name];

  Object.defineProperty(globalThis, name, {
    value: typeof value === 'function' && /^[a-z]/.test(name) ? value.bind(window) : value,
    configurable: true,
    writable: true,
  });
});

const { default: Editor } = await import(
  pathToFileURL(path.join(editorDir, 'dist/esm/index.js')).href
);
const editor = new Editor({
  el: window.document.getElementById('el'),
  initialEditType: 'wysiwyg',
  initialValue: '| a | b |\n| --- | --- |\n| c | d |',
});
const { view } = editor.wwEditor;
const cellPositions = [];

view.state.doc.descendants((node, pos) => {
  if (/^table(Head|Body)Cell$/.test(node.type.name)) {
    cellPositions.push(pos + 2);
  }
});

// jsdom has no layout: map the mouse x coordinate straight to a document position
view.posAtCoords = ({ left }) => {
  return { pos: left, inside: -1 };
};

const cells = view.dom.querySelectorAll('th, td');

cells[0].dispatchEvent(
  new window.MouseEvent('mousedown', { bubbles: true, clientX: cellPositions[0], clientY: 1 })
);
view.dom.dispatchEvent(
  new window.MouseEvent('mousemove', { bubbles: true, clientX: cellPositions[3], clientY: 1 })
);

const { selection } = view.state;

if (errors.length || !selection.isCellSelection) {
  console.error(
    'ESM smoke test failed:',
    errors.map(String).join('\n') || `selection is ${selection.constructor.name}`
  );
  process.exitCode = 1;
} else {
  console.log('ESM smoke test passed: table cell selection works with native ProseMirror classes');
}

editor.destroy();
