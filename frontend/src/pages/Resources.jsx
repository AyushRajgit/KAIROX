import { useEffect, useRef, useState } from 'react';
import { BookOpen, Calculator, CloudSun, Code2, FileText, FolderOpen, Globe, Mail, Network, Plus, Upload, X } from 'lucide-react';
import { integrations } from '../services/extensions';
import { TaskResult } from '../components/Results';
import { ResultType } from '../lib/results';

const tools = [
  [Calculator,'CalculatorTool','Mathematical calculations.','Implemented'],
  [CloudSun,'WeatherTool','Weather information for a location.','Implemented'],
  [Code2,'CompilerTool','Code compilation and execution through the agent.','Integrating'],
  [Mail,'Email Assistant','Email drafting and sending.','Planned'],
  [Globe,'Website Builder','Website generation and live previews.','Planned'],
  [BookOpen,'RAG Knowledge Base','Retrieval and cited answers.','Planned'],
  [Network,'MCP Integrations','Additional external tool connections.','Planned'],
];
function Title({ eyebrow, title, description }) {
  return <div className="page-title"><div className="eyebrow"><i/>{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>;
}
export function ToolsPage({ navigate }) {
  return <div className="page"><Title eyebrow="CAPABILITIES" title="Tools & integrations" description="Explore connected capabilities and the integration roadmap."/>
    <div className="resource-grid">{tools.map(([Icon, name, description, status]) => <article className="resource-card panel" key={name}>
      <div className="resource-top"><span className="resource-icon"><Icon size={22}/></span><span className={`badge ${status.toLowerCase()}`}>{status}</span></div>
      <h2>{name}</h2><p>{description}</p></article>)}</div>
    <div className="resource-actions"><button className="secondary" onClick={() => navigate('code')}><Code2 size={16}/>Code workspace</button>
      <button className="secondary" onClick={() => navigate('website')}><Globe size={16}/>Website drafts</button></div>
  </div>;
}
export function ProjectsPage({ ws, navigate }) {
  const [name, setName] = useState('');
  return <div className="page"><Title eyebrow="ORGANIZATION" title="Projects" description="Organize conversations into local workspace projects."/>
    <form className="inline-form panel" onSubmit={e => { e.preventDefault(); ws.addProject(name); setName(''); }}>
      <label htmlFor="project-name">New project</label><input id="project-name" value={name} onChange={e => setName(e.target.value)} placeholder="Project name" required/>
      <button className="primary" disabled={!name.trim()}><Plus size={16}/>Create</button></form>
    {!ws.projects.length ? <div className="empty-view panel"><FolderOpen size={26}/><h3>No projects yet</h3><p>Create a project, then assign conversations from the workspace.</p></div>
      : <div className="resource-grid">{ws.projects.map(p => <article className="resource-card panel" key={p.id}>
        <span className="resource-icon"><FolderOpen size={20}/></span><h2>{p.name}</h2>
        <p>{ws.history.filter(c => ws.assignments[c.id] === p.id).length} assigned conversations</p>
        {ws.history.filter(c => ws.assignments[c.id] === p.id).map(c => <button className="project-link" key={c.id} onClick={() => { ws.selectConversation(c.id); navigate('workspace'); }}>{c.title}</button>)}
      </article>)}</div>}
  </div>;
}
export function DocumentsPage({ ws, knowledge = false }) {
  const input = useRef(null);
  const [tab, setTab] = useState('uploaded');
  const [remote, setRemote] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState(null);
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (integrations.documentList) {
          const docs = await integrations.documentList();
          if (active) setRemote(docs);
        }
        if (knowledge && integrations.knowledgeCollections) {
          const items = await integrations.knowledgeCollections();
          if (active) setCollections(items);
        }
      } catch { if (active) setLoadError('Could not load knowledge sources.'); }
    }
    load();
    return () => { active = false; };
  }, [knowledge]);
  async function search(e) {
    e.preventDefault();
    if (!query.trim() || !integrations.knowledgeSearch) return;
    setSearching(true); setLoadError('');
    try {
      const result = await integrations.knowledgeSearch(query.trim());
      setAnswer({ ...result, type: ResultType.RAG_SEARCH });
    } catch { setLoadError('Knowledge search failed. Please try again.'); }
    finally { setSearching(false); }
  }
  return <div className="page"><Title eyebrow="KNOWLEDGE" title={knowledge ? 'Knowledge base' : 'Uploaded documents'}
    description={knowledge ? 'Manage document sources and indexing when retrieval is connected.' : 'Stage documents locally for a future upload integration.'}/>
    {knowledge && <div className="tabs standalone"><button className={tab === 'uploaded' ? 'chosen' : ''} onClick={() => setTab('uploaded')}>Document sources</button>
      <button className={tab === 'internal' ? 'chosen' : ''} onClick={() => setTab('internal')}>Internal knowledge</button></div>}
    {loadError && <p role="alert" className="muted">{loadError}</p>}
    {knowledge && integrations.knowledgeSearch && <form className="inline-form panel" onSubmit={search}>
      <label htmlFor="knowledge-query">Search knowledge</label><input id="knowledge-query" value={query} onChange={e => setQuery(e.target.value)} required/>
      <button className="primary" disabled={searching || !query.trim()}>{searching ? 'Searching…' : 'Search'}</button></form>}
    {answer && <section className="panel settings-card"><TaskResult result={answer}/></section>}
    {tab === 'internal' ? collections.length ? <div className="resource-grid">{collections.map(collection =>
      <article className="resource-card panel" key={collection.id}><h2>{collection.name}</h2><p>{collection.status || 'Status unavailable'}</p></article>)}</div>
      : <div className="empty-view panel"><BookOpen size={26}/><h3>{integrations.knowledgeCollections ? 'No collections returned' : 'Internal knowledge not connected'}</h3><p>Collections appear when the backend provides them.</p></div> : <>
      <div className="upload-panel panel"><span className="resource-icon"><Upload size={21}/></span><div><h2>Stage documents</h2>
        <p>{integrations.documentUpload ? 'Choose files, then upload them to the connected backend.' : 'Files stay in this browser session. Upload and indexing are not connected.'}</p></div>
        <input ref={input} type="file" multiple accept=".pdf,.docx,.txt" className="sr-only" tabIndex={-1} onChange={e => { ws.stageFiles(e.target.files); e.target.value = ''; }}/>
        <button className="secondary" onClick={() => input.current?.click()}>Choose files</button></div>
      {remote.length > 0 && <div className="document-list panel">{remote.map(document => <div className="document-row" key={document.id}>
        <FileText size={19}/><div><strong>{document.name}</strong><small>{document.status || 'Status unavailable'}</small></div></div>)}</div>}
      {ws.documents.length ? <div className="document-list panel">{ws.documents.map(({ key, file, uploading, remote: uploaded }) => <div className="document-row" key={key}>
        <FileText size={19}/><div><strong>{file.name}</strong><small>{Math.max(1, Math.ceil(file.size / 1024))} KB · {uploaded ? uploaded.status || 'Uploaded' : uploading ? 'Uploading…' : 'Local only'}</small></div>
        {integrations.documentUpload && !uploaded && <button className="secondary" disabled={uploading} onClick={() => ws.uploadDocument(key)}>Upload</button>}
        <button className="icon-btn" disabled={uploading} aria-label={`Remove ${file.name} from this list`} onClick={() => ws.setDocuments(d => d.filter(x => x.key !== key))}><X size={16}/></button></div>)}</div>
        : !remote.length && <div className="empty-view panel"><FileText size={26}/><h3>No documents staged</h3><p>Choose a PDF, DOCX, or TXT file to see its local metadata here.</p></div>}
    </>}
  </div>;
}
export function SettingsPage({ ws, openProfile }) {
  return <div className="page"><Title eyebrow="WORKSPACE" title="Settings" description="Manage your local workspace profile and connection details."/>
    <section className="panel settings-card"><h2>Workspace profile</h2><p>{ws.email || 'No email configured'}</p><button className="secondary" onClick={openProfile}>Edit profile</button></section>
    <section className="panel settings-card"><h2>Integration status</h2><p>Chat and history use the existing Spring API. Upload, retrieval, and preview integrations await backend contracts.</p>
      <span className="badge">{Object.values(integrations).some(Boolean) ? 'Extensions configured' : 'Extensions not connected'}</span></section>
  </div>;
}
