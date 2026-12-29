import Editor, { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api';
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker';
import 'monaco-editor/esm/vs/basic-languages/java/java.contribution';
import 'monaco-editor/esm/vs/basic-languages/python/python.contribution';
import 'monaco-editor/esm/vs/basic-languages/cpp/cpp.contribution';
import 'monaco-editor/esm/vs/basic-languages/javascript/javascript.contribution';
import 'monaco-editor/esm/vs/basic-languages/rust/rust.contribution';
import 'monaco-editor/esm/vs/basic-languages/go/go.contribution';
import 'monaco-editor/esm/vs/basic-languages/html/html.contribution';
import 'monaco-editor/esm/vs/basic-languages/css/css.contribution';

self.MonacoEnvironment = { getWorker: () => new EditorWorker() };
loader.config({ monaco });

function defineTheme(instance) {
  instance.editor.defineTheme('kairox', {
    base: 'vs-dark', inherit: true, rules: [],
    colors: { 'editor.background': '#0b1423', 'editor.lineHighlightBackground': '#111f34',
      'editorLineNumber.foreground': '#61748e', 'editorCursor.foreground': '#70adff' },
  });
}
export function CodeEditor({ value, onChange, language = 'java' }) {
  return <Editor height="340px" theme="kairox" beforeMount={defineTheme} language={language} value={value}
    onChange={next => onChange(next || '')} loading={<div className="loading-line">Loading editor…</div>}
    options={{ minimap: { enabled: false }, fontSize: 13, lineNumbersMinChars: 3, scrollBeyondLastLine: false,
      automaticLayout: true, padding: { top: 12 }, wordWrap: 'on', tabSize: 2 }}/>;
}
