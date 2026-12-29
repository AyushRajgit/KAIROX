import { lazy, Suspense, useState } from 'react';
import { Code2, Play, Terminal } from 'lucide-react';
import { Dialog } from '../components/Dialog';
import { Markdown } from '../components/Markdown';
import { ResultType } from '../lib/results';
const CodeEditor = lazy(() => import('../components/Editor').then(m => ({ default: m.CodeEditor })));
const languages = [['java','Java'],['python','Python'],['cpp','C++'],['c','C'],['javascript','JavaScript'],['rust','Rust'],['go','Go']];
export function CodeWorkspace({ ws, code, setCode, language, setLanguage, onRequireProfile }) {
  const [tab, setTab] = useState('code');
  const [stdin, setStdin] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [output, setOutput] = useState('');
  async function execute() {
    setConfirm(false); setTab('output');
    const fence = '`'.repeat(Math.max(3, ...Array.from(code.matchAll(/`+/g), m => m[0].length + 1)));
    const request = `Please explicitly execute the following ${language} code using the compiler tool. Report the actual output or error.\nStandard input:\n${stdin || '(empty)'}\n${fence}${language}\n${code}\n${fence}`;
    const response = await ws.sendRequest(request, ResultType.CODE_EXECUTION);
    setOutput(response ? response.content : 'The request failed. Check the workspace notification.');
  }
  return <div className="page">
    <div className="page-title"><div className="eyebrow"><i/>DEVELOPER WORKSPACE</div><h1>Code workspace</h1><p>Edit code and explicitly request execution from KAIROX.</p></div>
    <section className="panel editor-panel"><div className="editor-toolbar"><div className="tabs">
      <button className={tab === 'code' ? 'chosen' : ''} onClick={() => setTab('code')}><Code2 size={16}/>Code</button>
      <button className={tab === 'output' ? 'chosen' : ''} onClick={() => setTab('output')}><Terminal size={16}/>Output</button></div>
      <select aria-label="Programming language" value={language} onChange={e => setLanguage(e.target.value)}>
        {languages.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>
      {tab === 'code' ? <><Suspense fallback={<div className="loading-line">Loading editor…</div>}>
        <CodeEditor value={code} onChange={setCode} language={language}/></Suspense>
        <div className="stdin"><label htmlFor="stdin">Standard input</label><textarea id="stdin" value={stdin} onChange={e => setStdin(e.target.value)} rows={3} placeholder="Optional input"/></div></>
        : <div className="output-area">{ws.busy ? <p>Waiting for the backend response…</p> : output ? <Markdown content={output}/> : <p>No execution response yet.</p>}</div>}
      <div className="editor-footer"><span>Language support depends on the backend.</span><button className="primary" disabled={!code.trim() || ws.busy} onClick={() => ws.email ? setConfirm(true) : onRequireProfile()}><Play size={15}/>Execute</button></div>
    </section>
    {confirm && <Dialog title="Request code execution?" onClose={() => setConfirm(false)}>
      <p className="muted">This sends your code and standard input to the KAIROX backend for execution. Review the code before continuing.</p>
      <div className="dialog-actions"><button className="secondary" onClick={() => setConfirm(false)}>Cancel</button><button className="primary" onClick={execute}><Play size={15}/>Request execution</button></div>
    </Dialog>}
  </div>;
}
