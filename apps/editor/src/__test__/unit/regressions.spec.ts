import '@/i18n/en-us';
import Editor from '@/editor';
import { EditorOptions } from '@t/editor';

// Bugs reported on nhn/tui.editor that are fixed in Brioche.
describe('fixed TOAST UI Editor issues', () => {
  let container: HTMLElement;
  let editor: Editor;

  function createEditor(options: Partial<EditorOptions> = {}) {
    container = document.createElement('div');
    document.body.appendChild(container);
    editor = new Editor({ el: container, previewStyle: 'tab', ...options });

    return editor;
  }

  afterEach(() => {
    editor.destroy();
    document.body.removeChild(container);
  });

  // nhn/tui.editor#2769, #3205
  it.each(['markdown', 'wysiwyg'] as const)(
    'setMarkdown() emits a single change event with the new value (%s mode)',
    (initialEditType) => {
      createEditor({ initialEditType, initialValue: 'default' });
      const values: string[] = [];

      editor.on('change', () => values.push(editor.getMarkdown()));
      editor.setMarkdown('newValue');

      expect(values).toEqual(['newValue']);
    }
  );

  // nhn/tui.editor#3266
  it.each(['markdown', 'wysiwyg'] as const)(
    'undo right after loading keeps the initial value (%s mode)',
    (initialEditType) => {
      createEditor({ initialEditType, initialValue: 'hello world' });

      editor.exec('undo');

      expect(editor.getMarkdown()).toBe('hello world');
    }
  );

  it('undo still reverts changes made after loading', () => {
    createEditor({ initialEditType: 'markdown', initialValue: 'hello' });

    editor.moveCursorToEnd();
    editor.insertText(' world');
    editor.exec('undo');

    expect(editor.getMarkdown()).toBe('hello');
  });

  // nhn/tui.editor#3236
  it.each(['markdown', 'wysiwyg'] as const)(
    'getHTML() of an empty editor is an empty string (%s mode)',
    (initialEditType) => {
      createEditor({ initialEditType });

      expect(editor.getHTML()).toBe('');
    }
  );

  // nhn/tui.editor#2585, #2404
  it.each(['  ```', '   ```js', '  ```\n  x'])('typing %j in markdown mode does not throw', (text) => {
    createEditor({ initialEditType: 'markdown' });

    expect(() => text.split('').forEach((char) => editor.insertText(char))).not.toThrow();
    expect(editor.getMarkdown()).toBe(text);
  });

  // nhn/tui.editor#2632, #2784
  it('uses valid ARIA attributes', () => {
    createEditor();

    expect(container.querySelectorAll('[aria-role]')).toHaveLength(0);
    expect(container.querySelector('[role="tablist"], [role="tabpanel"]')).not.toBeNull();
    expect(container.querySelector('button.more')).toHaveAttribute('aria-label', 'More');
  });
});
