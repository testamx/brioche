import { defineComponent, h, ref, watch, onMounted, onBeforeUnmount, markRaw } from 'vue';
import Editor from 'brioche-editor';
import Viewer from 'brioche-editor/dist/toastui-editor-viewer';

const isDefined = (value) => typeof value !== 'undefined';

const editorEvents = [
  'load',
  'change',
  'caretChange',
  'focus',
  'blur',
  'keydown',
  'keyup',
  'beforePreviewRender',
  'beforeConvertWysiwygToMarkdown',
];

const defaultValueMap = {
  initialEditType: 'markdown',
  initialValue: '',
  height: '300px',
  previewStyle: 'vertical',
};

function buildOptions(props, emit, keys, extraEvents) {
  const events = {};

  editorEvents.forEach((event) => {
    events[event] = (...args) => {
      emit(event, ...args);
      if (extraEvents[event]) {
        extraEvents[event](...args);
      }
    };
  });

  const options = { ...props.options, events };

  keys.forEach((key) => {
    if (isDefined(props[key])) {
      options[key] = props[key];
    }
  });

  Object.keys(defaultValueMap).forEach((key) => {
    if (keys.indexOf(key) !== -1 && !options[key]) {
      options[key] = defaultValueMap[key];
    }
  });

  return options;
}

function useInstance(createInstance, emit, keys, props, extraEvents = {}) {
  const rootEl = ref(null);
  const instance = ref(null);

  onMounted(() => {
    const options = buildOptions(props, emit, keys, extraEvents);

    // markRaw: the editor manages its own DOM and must not become reactive.
    instance.value = markRaw(createInstance({ ...options, el: rootEl.value }));
  });

  onBeforeUnmount(() => {
    if (instance.value) {
      editorEvents.forEach((event) => instance.value.off(event));
      instance.value.destroy();
      instance.value = null;
    }
  });

  const invoke = (methodName, ...args) => {
    const inst = instance.value;

    return inst && typeof inst[methodName] === 'function' ? inst[methodName](...args) : null;
  };
  const getRootElement = () => rootEl.value;
  const getInstance = () => instance.value;

  return { rootEl, instance, invoke, getRootElement, getInstance };
}

export const BriocheEditor = defineComponent({
  name: 'ToastuiEditor',
  props: {
    previewStyle: { type: String },
    height: { type: String },
    initialEditType: { type: String },
    initialValue: { type: String },
    /** v-model: the Markdown content */
    modelValue: { type: String },
    options: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  emits: [...editorEvents, 'update:modelValue'],
  setup(props, { emit, expose }) {
    const propsWithModel = new Proxy(props, {
      get(target, key) {
        if (key === 'initialValue' && isDefined(target.modelValue)) {
          return target.modelValue;
        }

        return target[key];
      },
    });
    const api = useInstance(
      (options) => new Editor(options),
      emit,
      ['initialEditType', 'initialValue', 'height', 'previewStyle'],
      propsWithModel,
      {
        change: () => {
          if (api.instance.value) {
            emit('update:modelValue', api.instance.value.getMarkdown());
          }
        },
      }
    );

    watch(
      () => props.previewStyle,
      (value) => {
        if (value) {
          api.invoke('changePreviewStyle', value);
        }
      }
    );
    watch(
      () => props.height,
      (value) => {
        if (value) {
          api.invoke('setHeight', value);
        }
      }
    );
    watch(
      () => props.modelValue,
      (value) => {
        if (isDefined(value) && api.instance.value && value !== api.instance.value.getMarkdown()) {
          api.instance.value.setMarkdown(value, false);
        }
      }
    );

    expose({
      invoke: api.invoke,
      getRootElement: api.getRootElement,
      getInstance: api.getInstance,
    });

    return () => h('div', { ref: api.rootEl });
  },
});

export const BriocheViewer = defineComponent({
  name: 'ToastuiEditorViewer',
  props: {
    height: { type: String },
    initialValue: { type: String },
    options: {
      type: Object,
      default: () => {
        return {};
      },
    },
  },
  emits: editorEvents,
  setup(props, { emit, expose }) {
    const api = useInstance(
      (options) => new Viewer(options),
      emit,
      ['initialValue', 'height'],
      props
    );

    watch(
      () => props.initialValue,
      (value) => {
        if (isDefined(value)) {
          api.invoke('setMarkdown', value);
        }
      }
    );

    expose({
      invoke: api.invoke,
      getRootElement: api.getRootElement,
      getInstance: api.getInstance,
    });

    return () => h('div', { ref: api.rootEl });
  },
});

// Same export names as the TOAST UI Vue wrapper, so migrating is a package-name change.
export { BriocheEditor as Editor, BriocheViewer as Viewer };
