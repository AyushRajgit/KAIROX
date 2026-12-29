import { useState } from 'react';
import { BookOpen, ChevronDown, Code2, Files, FolderOpen, Globe, Layers3, MessageSquare, PanelLeftClose, PanelLeftOpen, Plus, Settings2, UserRound, Wrench, X } from 'lucide-react';
import { Brand, Mark } from './Brand';

const primary = [
  ['workspace', 'Agent workspace', Layers3], ['projects', 'Projects', FolderOpen],
  ['code', 'Code workspace', Code2], ['website', 'Website workspace', Globe],
];
const resources = [
  ['tools', 'Tools & integrations', Wrench], ['knowledge', 'Knowledge base', BookOpen],
  ['documents', 'Uploaded documents', Files],
];
export function Sidebar({ ws, page, navigate, onNew, collapsed, setCollapsed, mobileOpen, closeMobile, openProfile }) {
  function go(next) { navigate(next); closeMobile(); }
  const items = group => group.map(([key, label, Icon]) => <button key={key} title={label}
    className={`nav-item ${page === key ? 'active' : ''}`} aria-current={page === key ? 'page' : undefined}
    onClick={() => go(key)}><Icon size={18}/><span>{label}</span>{page === key && <i/>}</button>);
  return <>
    {mobileOpen && <button className="scrim" aria-label="Close navigation" onClick={closeMobile}/>}
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'open' : ''}`}>
      <div className="brand-row">{collapsed && !mobileOpen ? <Mark size={34} className="brand-mark"/> : <Brand/>}
        <button className="icon-btn collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
          {collapsed ? <PanelLeftOpen size={17}/> : <PanelLeftClose size={17}/>}</button>
        <button className="icon-btn close-mobile" aria-label="Close navigation" onClick={closeMobile}><X size={18}/></button>
      </div>
      <div className="side-scroll">
        <button className="new-btn" onClick={() => { onNew(); closeMobile(); }} disabled={ws.busy} title="New conversation"><Plus size={18}/><span>New conversation</span></button>
        <div className="side-label">WORKSPACE</div><nav aria-label="Workspace">{items(primary)}</nav>
        <div className="side-label">RESOURCES</div><nav aria-label="Resources">{items(resources)}</nav>
        <div className="side-label history-label">CONVERSATIONS</div>
        {ws.historyState === 'loading' ? <div className="side-empty">Loading history…</div>
          : ws.historyState === 'error' ? <div className="side-empty">History unavailable. <button onClick={() => ws.refreshHistory()}>Retry</button></div>
          : ws.history.length ? <div className="history-list">{ws.history.map(item =>
            <button className={`history-item ${ws.id === item.id ? 'selected' : ''}`} key={item.id} disabled={ws.busy}
              onClick={() => { ws.selectConversation(item.id); go('workspace'); }} title={item.title}><MessageSquare size={15}/><span>{item.title}</span></button>)}</div>
          : <div className="side-empty"><MessageSquare size={17}/><p>{ws.email ? 'No conversations yet.' : 'Your history appears here.'}</p>
            {!ws.email && <button onClick={openProfile}>Set workspace email</button>}</div>}
      </div>
      <div className="side-bottom">
        <button className={`nav-item settings-link ${page === 'settings' ? 'active' : ''}`} title="Settings" onClick={() => go('settings')}><Settings2 size={18}/><span>Settings</span></button>
        <button className="profile" onClick={openProfile} title="Workspace profile">
          <span className="avatar"><UserRound size={18}/></span><span className="profile-name"><strong>Workspace profile</strong><small>{ws.email || 'Configure email'}</small></span><ChevronDown size={15}/>
        </button>
      </div>
    </aside>
  </>;
}
