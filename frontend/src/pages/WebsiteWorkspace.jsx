import { lazy, Suspense, useState } from 'react';
import { Code2, Globe, Monitor, Send } from 'lucide-react';
const CodeEditor = lazy(() => import('../components/Editor').then(m => ({ default: m.CodeEditor })));
function extractHtml(text) {
  const block = text.match(/```(?:html|HTML)\s*\n([\s\S]*?)```/);
  if (block) return block[1];
  const direct = text.match(/<!doctype html[\s\S]*?<\/html>/i);
  return direct?.[0] || null;
}
export function WebsiteWorkspace({ ws, source, setSource, onRequireProfile }) {
  const [tab, setTab] = useState('source');
  const [instruction, setInstruction] = useState('');
  const [notice, setNotice] = useState('');
  async function generate() {
    if (!ws.email) { onRequireProfile(); return; }
    const prompt = source
      ? `Refine this website according to the instruction. Return the complete single HTML file in an HTML code block.\nInstruction: ${instruction}\nCurrent source:\n${source}`
      : `Create a website from this request. Return a complete single HTML file with its CSS and JavaScript in an HTML code block.\nRequest: ${instruction}`;
    const response = await ws.sendRequest(prompt);
    if (!response) return;
    const html = extractHtml(response.content);
    if (html) { setSource(html); setTab('source'); setInstruction(''); setNotice('Website source received from the backend.'); }
    else setNotice('The response did not contain a complete HTML file. Review it in the conversation.');
  }
  return <div className="page"><div className="page-title"><div className="eyebrow"><i/>CREATIVE WORKSPACE</div>
    <h1>Website workspace</h1><p>Generate and refine website source through the agent.</p></div>
    <section className="panel editor-panel"><div className="editor-toolbar"><div className="tabs">
      <button className={tab === 'source' ? 'chosen' : ''} onClick={() => setTab('source')}><Code2 size={16}/>Source</button>
      <button className={tab === 'preview' ? 'chosen' : ''} onClick={() => setTab('preview')}><Monitor size={16}/>Preview</button></div>
      <span className="badge">HTML project</span></div>
      {tab === 'source' ? <Suspense fallback={<div className="loading-line">Loading editor…</div>}><CodeEditor value={source} onChange={setSource} language="html"/></Suspense>
        : <div className="empty-view"><Monitor size={26}/><h3>Live preview unavailable</h3><p>The backend does not expose a website preview contract. Your source remains editable in the Source tab.</p></div>}
      <div className="stdin"><label htmlFor="website-instruction">{source ? 'Refinement instruction' : 'Website brief'}</label>
        <textarea id="website-instruction" value={instruction} onChange={e => setInstruction(e.target.value)} rows={3} placeholder="Describe the website or the changes you want…"/>
      </div><div className="editor-footer"><span>{notice || 'Source is kept in this workspace session.'}</span>
        <button className="primary" onClick={generate} disabled={!instruction.trim() || ws.busy}><Send size={15}/>{source ? 'Refine' : 'Generate draft'}</button></div>
    </section>
  </div>;
}
