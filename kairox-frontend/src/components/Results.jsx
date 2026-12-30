import { FileText, Globe, Terminal, Wrench } from 'lucide-react';
import { lazy, Suspense } from 'react';
import { ResultType } from '../lib/results';
const MarkdownView = lazy(() => import('./Markdown').then(m => ({ default: m.Markdown })));
function Markdown(props) {
  return <Suspense fallback={<p className="loading-line">Loading response…</p>}><MarkdownView {...props}/></Suspense>;
}

function Sources({ sources = [] }) {
  return sources.length > 0 && <div className="sources"><h3>Sources</h3>{sources.map((source, index) =>
    <div className="source-item" key={index}><FileText size={16}/><div><strong>{source.title}</strong>
      <small>{source.kind === 'internal' ? 'Internal knowledge' : 'Uploaded document'}{source.page != null ? ` · Page ${source.page}` : ''}</small>
      {source.excerpt && <p>{source.excerpt}</p>}</div></div>)}</div>;
}
// These views consume the normalized frontend model only. Map documented API
// responses into this model in services/extensions.js.
export function TaskResult({ result, onOpenCode, onOpenWebsite }) {
  if (!result) return null;
  switch (result.type) {
    case ResultType.WEBSITE_GENERATION:
      return <div className="result-card"><h3><Globe size={16}/>Website source</h3>
        <Markdown content={result.content} onOpenCode={onOpenCode}/>
        {result.html && <button className="secondary" onClick={() => onOpenWebsite?.(result.html)}>Open website draft</button>}</div>;
    case ResultType.DOCUMENT_ANALYSIS:
    case ResultType.RAG_SEARCH:
      return <div className="result-card"><Markdown content={result.content} onOpenCode={onOpenCode}/><Sources sources={result.sources}/></div>;
    case ResultType.CODE_EXECUTION:
      return <div className="result-card"><h3><Terminal size={16}/>Backend execution response</h3><Markdown content={result.content} onOpenCode={onOpenCode}/></div>;
    case ResultType.TOOL_EXECUTION:
      return <div className="result-card"><h3><Wrench size={16}/>{result.toolName || 'Tool result'}</h3><Markdown content={result.content} onOpenCode={onOpenCode}/></div>;
    default: return <Markdown content={result.content} onOpenCode={onOpenCode}/>;
  }
}
