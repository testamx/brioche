import { DefineComponent } from 'vue';
import ToastuiEditor, { EditorOptions, ViewerOptions } from 'brioche-editor';
import ToastuiEditorViewer from 'brioche-editor/dist/toastui-editor-viewer';

// eslint-disable-next-line @typescript-eslint/ban-types
type FunctionKeys<T extends object> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];

type EditorFnKeys = FunctionKeys<ToastuiEditor>;
type ViewerFnKeys = FunctionKeys<ToastuiEditorViewer>;

export interface EditorProps {
  previewStyle?: 'tab' | 'vertical';
  height?: string;
  initialEditType?: 'markdown' | 'wysiwyg';
  initialValue?: string;
  /** v-model: the Markdown content */
  modelValue?: string;
  options?: Partial<Omit<EditorOptions, 'el'>>;
}

export interface ViewerProps {
  height?: string;
  initialValue?: string;
  options?: Partial<Omit<ViewerOptions, 'el'>>;
}

export interface EditorExposed {
  invoke<T extends EditorFnKeys>(
    fname: T,
    ...args: Parameters<ToastuiEditor[T]>
  ): ReturnType<ToastuiEditor[T]>;
  getRootElement(): HTMLElement;
  getInstance(): ToastuiEditor | null;
}

export interface ViewerExposed {
  invoke<T extends ViewerFnKeys>(
    fname: T,
    ...args: Parameters<ToastuiEditorViewer[T]>
  ): ReturnType<ToastuiEditorViewer[T]>;
  getRootElement(): HTMLElement;
  getInstance(): ToastuiEditorViewer | null;
}

export declare const Editor: DefineComponent<EditorProps>;
export declare const Viewer: DefineComponent<ViewerProps>;
export declare const BriocheEditor: typeof Editor;
export declare const BriocheViewer: typeof Viewer;
