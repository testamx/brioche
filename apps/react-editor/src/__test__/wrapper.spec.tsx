import React, { StrictMode, createRef, act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import ToastuiEditor from 'brioche-editor';
import { Editor, Viewer } from '../index';

// Tell React this is a test environment that wraps updates in act().
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

describe('React wrapper (React 19)', () => {
  let container: HTMLElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it('destroys the discarded instance under StrictMode (mount, unmount, mount)', () => {
    const destroy = jest.spyOn(ToastuiEditor.prototype, 'destroy');

    act(() => {
      root.render(
        <StrictMode>
          <Editor initialValue="hello" />
        </StrictMode>
      );
    });

    // React 18+ StrictMode mounts twice in development: the first editor must not leak.
    expect(destroy).toHaveBeenCalledTimes(1);
    expect(container.querySelectorAll('.toastui-editor-defaultUI')).toHaveLength(1);
    destroy.mockRestore();
  });

  it('exposes the editor instance and forwards events', () => {
    const ref = createRef<Editor>();
    const onChange = jest.fn();

    act(() => {
      root.render(<Editor ref={ref} initialValue="hello" onChange={onChange} />);
    });

    const editor = ref.current!.getInstance();

    expect(editor.getMarkdown()).toBe('hello');
    expect(ref.current!.getRootElement()).toBe(container.firstChild);

    act(() => editor.setMarkdown('changed'));

    expect(onChange).toHaveBeenCalled();
  });

  it('destroys the editor on unmount', () => {
    const ref = createRef<Editor>();

    act(() => {
      root.render(<Editor ref={ref} initialValue="bye" />);
    });
    const editor = ref.current!.getInstance();
    const destroy = jest.spyOn(editor, 'destroy');

    act(() => root.render(<div />));

    expect(destroy).toHaveBeenCalledTimes(1);
    expect(container.querySelector('.toastui-editor-defaultUI')).toBeNull();
  });

  it('renders the viewer once under StrictMode and cleans it up', () => {
    act(() => {
      root.render(
        <StrictMode>
          <Viewer initialValue="# Title" />
        </StrictMode>
      );
    });

    expect(container.querySelectorAll('.toastui-editor-contents')).toHaveLength(1);
    expect(container.querySelector('h1')!.textContent).toBe('Title');
  });
});
