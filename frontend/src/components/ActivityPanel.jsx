import { Activity, AlertCircle, Check, CircleDot, Clock3, MessageSquareText, Radio } from 'lucide-react';
const statusIcons = { Idle: CircleDot, Processing: Clock3, Completed: Check, Failed: AlertCircle, Executing: Activity, 'Tool Selected': Activity };
export function ActivityPanel({ activity }) {
  const Icon = statusIcons[activity.status] || CircleDot;
  return <aside className="activity panel">
    <div className="panel-head"><span className="head-icon"><Radio size={17}/></span><h2>Agent activity</h2></div>
    <div className="activity-body"><div className="micro">CURRENT STATUS</div>
      <div className={`status-box status-${activity.status.toLowerCase()}`}><span className="status-icon"><Icon size={17}/></span>
        <div><strong>{activity.status}</strong><small>{activity.status === 'Idle' ? 'Awaiting a request' : activity.status === 'Processing' ? 'Waiting for backend' : activity.status === 'Completed' ? 'Response received' : activity.status === 'Failed' ? 'Request failed' : 'Backend event received'}</small></div></div>
      <div className="rule"/><div className="micro">TASK ACTIVITY</div>
      {activity.status === 'Idle' ? <div className="activity-empty">
        <div className="timeline-art"><span><MessageSquareText size={17}/></span><i/><span><Clock3 size={17}/></span></div>
        <strong>No activity yet</strong><p>Send a request to see its status and results here.</p>
      </div> : <div className="events">
        <div className="event"><MessageSquareText size={15}/><div><strong>User request</strong><p>{activity.request}</p></div></div>
        {activity.events?.map((event, i) => <div className="event" key={i}><Activity size={15}/><div><strong>{event.toolName}</strong><p>{event.status}</p>{event.result && <pre>{String(event.result)}</pre>}</div></div>)}
        <div className="event"><Icon size={15}/><div><strong>{activity.status}</strong><p>{activity.error || (activity.status === 'Completed' ? 'The backend returned a response.' : 'Waiting for the backend.')}</p></div></div>
        {activity.result && <details><summary>Response summary</summary><p>{activity.result}</p></details>}
      </div>}
      <div className="activity-note"><Radio size={15}/><p>Tool details appear when the backend provides activity events.</p></div>
    </div>
  </aside>;
}
