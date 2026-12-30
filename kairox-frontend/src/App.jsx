import { lazy, Suspense, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ProfileDialog } from './components/Dialog';
import { Workspace } from './pages/Workspace';
import { DocumentsPage, ProjectsPage, SettingsPage, ToolsPage } from './pages/Resources';
import { useWorkspace } from './hooks/useWorkspace';

const CodeWorkspace = lazy(() => import('./pages/CodeWorkspace').then(m => ({ default: m.CodeWorkspace })));
const WebsiteWorkspace = lazy(() => import('./pages/WebsiteWorkspace').then(m => ({ default: m.WebsiteWorkspace })));
const labels = { workspace: 'Agent workspace', projects: 'Projects', code: 'Code workspace', website: 'Website workspace',
  tools: 'Tools & integrations', knowledge: 'Knowledge base', documents: 'Uploaded documents', settings: 'Settings' };

export default function App() {
  const ws = useWorkspace();
  const reduced = useReducedMotion();
  const [page, setPage] = useState('workspace');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profile, setProfile] = useState(false);
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('java');
  const [source, setSource] = useState('');
  function newConversation() { ws.reset(); setPage('workspace'); }
  function openCode(value, lang) {
    if (['html', 'HTML'].includes(lang)) { openWebsite(value); return; }
    setCode(value); setLanguage(['java','python','cpp','c','javascript','rust','go'].includes(lang) ? lang : 'java'); setPage('code');
  }
  function openWebsite(value) { setSource(value); setPage('website'); }
  function send() { if (!ws.email) setProfile(true); else ws.sendDraft(); }
  const connection = { unchecked: 'API not checked', connected: 'API reachable', unreachable: 'API unavailable' }[ws.connection];
  return <div className={`app-shell ${collapsed ? 'compact' : ''}`}>
    <Sidebar ws={ws} page={page} navigate={setPage} onNew={newConversation} collapsed={collapsed} setCollapsed={setCollapsed}
      mobileOpen={mobileOpen} closeMobile={() => setMobileOpen(false)} openProfile={() => setProfile(true)}/>
    <div className="main-area"><header className="topbar">
      <div className="crumb"><button className="icon-btn menu" aria-label="Open navigation" onClick={() => setMobileOpen(true)}><Menu size={20}/></button>
        <span>Workspace</span><ChevronRight size={15}/><strong>{labels[page]}</strong></div>
      <span className={`connection ${ws.connection}`}><i/>{connection}</span>
    </header>
    <AnimatePresence mode="wait" initial={false}><motion.div key={page} initial={reduced ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .16 }}>
      <Suspense fallback={<div className="page loading-line">Loading workspace…</div>}>
        {page === 'workspace' && <Workspace ws={ws} onSend={send} onOpenCode={openCode} onOpenWebsite={openWebsite}/>}
        {page === 'projects' && <ProjectsPage ws={ws} navigate={setPage}/>}
        {page === 'tools' && <ToolsPage navigate={setPage}/>}
        {page === 'knowledge' && <DocumentsPage ws={ws} knowledge/>}
        {page === 'documents' && <DocumentsPage ws={ws}/>}
        {page === 'settings' && <SettingsPage ws={ws} openProfile={() => setProfile(true)}/>}
        {page === 'code' && <CodeWorkspace ws={ws} code={code} setCode={setCode} language={language} setLanguage={setLanguage} onRequireProfile={() => setProfile(true)}/>}
        {page === 'website' && <WebsiteWorkspace ws={ws} source={source} setSource={setSource} onRequireProfile={() => setProfile(true)}/>}
      </Suspense>
    </motion.div></AnimatePresence></div>
    {profile && <ProfileDialog email={ws.email} onSave={ws.saveEmail} onClose={() => setProfile(false)}/>}
    {ws.toast && <div role="status" className="toast">{ws.toast}</div>}
  </div>;
}
