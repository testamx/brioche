import { createApp, h, ref, nextTick } from 'vue';
import { Editor, Viewer } from '../index';

function mount(render) {
  const el = document.createElement('div');

  document.body.appendChild(el);
  const app = createApp({ render });

  app.mount(el);

  return {
    el,
    unmount() {
      app.unmount();
      el.remove();
    },
  };
}

describe('Vue 3 wrapper', () => {
  it('mounts one editor with the initial value and exposes the instance', async () => {
    const editorRef = ref(null);
    const { el, unmount } = mount(() => h(Editor, { ref: editorRef, initialValue: 'hello' }));

    await nextTick();

    expect(el.querySelectorAll('.toastui-editor-defaultUI')).toHaveLength(1);
    expect(editorRef.value.getInstance().getMarkdown()).toBe('hello');
    expect(editorRef.value.invoke('getMarkdown')).toBe('hello');
    expect(editorRef.value.getRootElement()).toBe(el.firstChild);
    unmount();
  });

  it('supports v-model in both directions', async () => {
    const content = ref('first');
    const editorRef = ref(null);
    const { unmount } = mount(() =>
      h(Editor, {
        ref: editorRef,
        modelValue: content.value,
        'onUpdate:modelValue': (value) => {
          content.value = value;
        },
      })
    );

    await nextTick();
    const editor = editorRef.value.getInstance();

    expect(editor.getMarkdown()).toBe('first');

    // editor -> model
    editor.setMarkdown('typed in the editor');
    await nextTick();
    expect(content.value).toBe('typed in the editor');

    // model -> editor
    content.value = 'set from the app';
    await nextTick();
    await nextTick();
    expect(editor.getMarkdown()).toBe('set from the app');
    unmount();
  });

  it('emits editor events and applies height changes', async () => {
    const height = ref('300px');
    const onChange = jest.fn();
    const editorRef = ref(null);
    const { unmount } = mount(() => h(Editor, { ref: editorRef, height: height.value, onChange }));

    await nextTick();
    const editor = editorRef.value.getInstance();
    const setHeight = jest.spyOn(editor, 'setHeight');

    editor.setMarkdown('x');
    expect(onChange).toHaveBeenCalled();

    height.value = '500px';
    await nextTick();
    await nextTick();
    expect(setHeight).toHaveBeenCalledWith('500px');
    unmount();
  });

  it('destroys the editor on unmount', async () => {
    const editorRef = ref(null);
    const { el, unmount } = mount(() => h(Editor, { ref: editorRef }));

    await nextTick();
    const destroy = jest.spyOn(editorRef.value.getInstance(), 'destroy');

    unmount();

    expect(destroy).toHaveBeenCalledTimes(1);
    expect(el.querySelector('.toastui-editor-defaultUI')).toBeNull();
  });

  it('renders the viewer', async () => {
    const { el, unmount } = mount(() => h(Viewer, { initialValue: '# Title' }));

    await nextTick();

    expect(el.querySelector('h1').textContent).toBe('Title');
    unmount();
  });
});
