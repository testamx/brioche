# 🥐 Brioche Editor for React

> This is a [React](https://reactjs.org/) component wrapping [Brioche Editor](https://github.com/testamx/brioche/tree/master/apps/editor).

[![npm version](https://img.shields.io/npm/v/brioche-editor-react.svg)](https://www.npmjs.com/package/brioche-editor-react)

## 🚩 Table of Contents

- [Install](#-install)
- [Usage](#-usage)

## 💾 Install

### Using npm

```sh
npm install --save brioche-editor-react
```

## 📝 Usage

### Import

You can use Brioche Editor for React as a ECMAScript module or a CommonJS module. As this module does not contain CSS files, you should import `toastui-editor.css` from `brioche-editor` in the script.

- ES Modules

```js
import 'brioche-editor/dist/toastui-editor.css';

import { Editor } from 'brioche-editor-react';
```

- CommonJS

```js
require('brioche-editor/dist/toastui-editor.css');

const { Editor } = require('brioche-editor-react');
```

### Props

[All the options of the Brioche Editor](https://nhn.github.io/tui.editor/latest/ToastUIEditor) are supported in the form of props.

```js
import 'brioche-editor/dist/toastui-editor.css';

import { Editor } from 'brioche-editor-react';

const MyComponent = () => (
  <Editor
    initialValue="hello react editor world!"
    previewStyle="vertical"
    height="600px"
    initialEditType="markdown"
    useCommandShortcut={true}
  />
);
```

### Instance Methods

For using [instance methods of Brioche Editor](https://nhn.github.io/tui.editor/latest/ToastUIEditor#addHook), first thing to do is creating Refs of wrapper component using [`createRef()`](https://reactjs.org/docs/refs-and-the-dom.html#creating-refs). But the wrapper component does not provide a way to call instance methods of Brioche Editor directly. Instead, you can call `getInstance()` method of the wrapper component to get the instance, and call the methods on it.

```js
import 'brioche-editor/dist/toastui-editor.css';

import { Editor } from 'brioche-editor-react';

class MyComponent extends React.Component {
  editorRef = React.createRef();

  handleClick = () => {
    this.editorRef.current.getInstance().exec('bold');
  };

  render() {
    return (
      <>
        <Editor
          previewStyle="vertical"
          height="400px"
          initialEditType="markdown"
          initialValue="hello"
          ref={this.editorRef}
        />
        <button onClick={this.handleClick}>make bold</button>
      </>
    );
  }
}
```

#### Getting the Root Element

An instance of the wrapper component also provides a handy method for getting the root element. If you want to manipulate the root element directly, you can call `getRootElement` to get the element.

```js
import 'brioche-editor/dist/toastui-editor.css';

import { Editor } from 'brioche-editor-react';

class MyComponent extends React.Component {
  editorRef = React.createRef();

  handleClickButton = () => {
    this.editorRef.current.getRootElement().classList.add('my-editor-root');
  };

  render() {
    return (
      <>
        <Editor
          previewStyle="vertical"
          height="400px"
          initialEditType="markdown"
          initialValue="hello"
          ref={this.editorRef}
        />
        <button onClick={this.handleClickButton}>Click!</button>
      </>
    );
  }
}
```

### Events

[All the events of Brioche Editor](https://nhn.github.io/tui.editor/latest/ToastUIEditor#focus) are supported in the form of `on[EventName]` props. The first letter of each event name should be capitalized. For example, for using `focus` event you can use `onFocus` prop like the example below.

```js
import 'brioche-editor/dist/toastui-editor.css';

import { Editor } from 'brioche-editor-react';

class MyComponent extends React.Component {
  handleFocus = () => {
    console.log('focus!!');
  };

  render() {
    return (
      <Editor
        previewStyle="vertical"
        height="400px"
        initialEditType="markdown"
        initialValue="hello"
        ref={this.editorRef}
        onFocus={this.handleFocus}
      />
    );
  }
}
```
