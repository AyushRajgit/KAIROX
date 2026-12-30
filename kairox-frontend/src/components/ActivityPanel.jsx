import { Activity, AlertCircle, Check, CircleDot, Clock3, MessageSquareText, Radio } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { SymbioteCore } from './WelcomeArt';
const statusIcons = { Idle: CircleDot, Processing: Clock3, Completed: Check, Failed: AlertCircle, Executing: Activity, 'Tool Selected': Activity };
function ToolConnection({ event, active }) {
  const reduced = useReducedMotion();
  return <div className={`tool-connection ${active ? 'connected-tool' : ''}`}>
    <span className="connection-core"><CircleDot size={15}/></span>
    <svg viewBox="0 0 64 16" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 8C18 8 22 2 36 7S52 12 64 8" fill="none" stroke="#53677f" strokeWidth="1.2"/>
      {active && <motion.path d="M0 8C18 8 22 2 36 7S52 12 64 8" fill="none" stroke="#75b8ff"
        strokeWidth="2" strokeDasharray="5 7" animate={reduced ? undefined : { strokeDashoffset: [0, -24] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}/>}
    </svg>
    <span className="connection-tool"><Activity size={14}/><span>{event.toolName}</span></span>
  </div>;
}
export function ActivityPanel({ activity, busy = false }) {
  const Icon = statusIcons[activity.status] || CircleDot;
  const tool = activity.events?.filter(event => event.toolName).at(-1);
  const toolActive = ['Tool Selected', 'Executing'].includes(activity.status);
  return <aside className="activity panel">
    <div className="panel-head"><span className="head-icon"><Radio size={17}/></span><h2>Agent activity</h2></div>
    <div className="activity-body">
      <div className={`core-monitor ${busy ? 'core-busy' : ''}`} aria-hidden="true"><SymbioteCore compact active={busy}/></div>
      <div className="micro">CURRENT STATUS</div>
      <div className={`status-box status-${activity.status.toLowerCase().replaceAll(' ', '-')}`}><span className="status-icon"><Icon size={17}/></span>
        <div><strong>{activity.status}</strong><small>{activity.status === 'Idle' ? 'Awaiting a request' : activity.status === 'Processing' ? 'Waiting for backend' : activity.status === 'Completed' ? 'Response received' : activity.status === 'Failed' ? 'Request failed' : 'Backend event received'}</small></div></div>
      {tool && <ToolConnection event={tool} active={toolActive}/>}
      <div className="rule"/><div className="micro">TASK ACTIVITY</div>
      {activity.status === 'Idle' ? <div className="activity-empty">
        <div className="timeline-art"><span><MessageSquareText size={17}/></span><i/><span><Clock3 size={17}/></span></div>
        <strong>No activity yet</strong><p>Send a request to see its status and results here.</p>
      </div> : <div className="events">
        <div className="event"><MessageSquareText size={15}/><div><strong>User request</strong><p>{activity.request}</p></div></div>
        {activity.events?.map((event, i) => <div className="event" key={i}><Activity size={15}/><div><strong>{event.toolName}</strong><p>{event.status}</p>
          {event.error && <p>{event.error}</p>}{event.result != null && <pre>{typeof event.result === 'string' ? event.result : JSON.stringify(event.result, null, 2)}</pre>}</div></div>)}
        <div className="event"><Icon size={15}/><div><strong>{activity.status}</strong><p>{activity.error || (activity.status === 'Completed' ? 'The backend returned a response.' : 'Waiting for the backend.')}</p></div></div>
        {activity.result && <details><summary>Response summary</summary><p>{activity.result}</p></details>}
      </div>}
      <div className="activity-note"><Radio size={15}/><p>Tool details appear when the backend provides activity events.</p></div>
    </div>
  </aside>;
}
