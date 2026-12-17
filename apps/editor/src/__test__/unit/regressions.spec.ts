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

  describe('escaping text typed in WYSIWYG mode', () => {
    function toMarkdown(text: string) {
      const paragraph = document.createElement('p');

      paragraph.textContent = text;
      editor.setHTML(paragraph.outerHTML);

      return editor.getMarkdown();
    }

    beforeEach(() => createEditor({ initialEditType: 'wysiwyg' }));

    it.each([
      // nhn/tui.editor#2813: the comma was escaped
      ['- foo, bar', '\\- foo, bar'],
      // nhn/tui.editor#3256: the dots of the URL were escaped
      ['- http://www.google.com', '\\- http://www.google.com'],
      ['1. first', '1\\. first'],
      ['# heading', '\\# heading'],
      // nhn/tui.editor#2546: 4 backslashes came back as 3
      ['\\\\\\\\', '\\\\\\\\\\\\\\\\'],
    ])('%j becomes %j', (text, markdown) => {
      expect(toMarkdown(text)).toBe(markdown);
    });

    // Before, '+ item' and '1) item' turned into lists and '&amp;' into '&'.
    it.each([
      '- foo, bar', '- http://www.google.com', '-5 degrees', 'a - b', '+ plus item', '* star item',
      '1. first', '1) first', '1.5 points', '> quote', '# heading', '#hashtag', '***', '---',
      '- - -', '```', '~~~ x', 'snake_case_name', '2*3*4', 'C:\\path\\to\\file', '\\',
      '\\\\\\\\', 'end \\', '[not a link](x)', '[ref]: http://x', 'a | b', '<div>',
      'a < b > c', '&amp;', 'www.example.com/a.b', '`code`', '~~strike~~', '{curly}',
    ])('%j survives WYSIWYG -> Markdown -> WYSIWYG', (text) => {
      editor.setMarkdown(toMarkdown(text));

      expect((editor as any).wwEditor.view.state.doc.textContent).toBe(text);
    });
  });
});
