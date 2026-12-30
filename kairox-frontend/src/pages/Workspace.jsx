import { useEffect, useRef } from 'react';
import { Calculator, CloudSun, Code2, Globe, UserRound } from 'lucide-react';
import { Mark } from '../components/Brand';
import { WelcomeArt } from '../components/WelcomeArt';
import { Composer } from '../components/Composer';
import { TaskResult } from '../components/Results';
import { ActivityPanel } from '../components/ActivityPanel';
import { motion, useReducedMotion } from 'framer-motion';

const prompts = [
  [Calculator, 'Calculate something', 'Solve a calculation', 'Calculate (125 * 48) + 360.'],
  [CloudSun, 'Check the weather', 'Get a local forecast', 'What is the weather in London today?'],
  [Code2, 'Write code', 'Generate a code example', 'Write a Java function that reverses a string.'],
  [Globe, 'Draft a website', 'Generate website source', 'Create a responsive landing page in a single HTML file with CSS and JavaScript.'],
];
export function Workspace({ ws, onSend, onOpenCode, onOpenWebsite }) {
  const bottom = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => { if (ws.messages.length) bottom.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'instant' : 'smooth' }); }, [ws.messages, ws.busy, reduced]);
  const conversation = ws.messages.length > 0 || ws.loading;
  return <div className="page">
    <div className="page-title"><div className="eyebrow"><i/>CONTROL CENTER</div><h1>Agent workspace</h1><p>Intelligence That Takes Action.</p></div>
    <div className="workspace-grid"><main className="workspace-content">
      {!conversation ? <>
        <section className="welcome panel"><WelcomeArt active={ws.busy}/><div className="welcome-text"><div className="eyebrow center"><i/>KAIROX AGENT</div>
          <h2>What can I help you with?</h2><p>Delegate a task, explore an idea, or start a conversation.</p></div></section>
      </> : <section className="conversation panel">
        <div className="conversation-head"><h2>Conversation</h2>{ws.id != null && <select aria-label="Assign conversation to project"
          value={ws.assignments[ws.id] || ''} onChange={e => ws.assignProject(ws.id, e.target.value)}>
          <option value="">No project</option>{ws.projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select>}</div>
        <div className="messages" aria-live="polite">{ws.loading && <div className="loading-line">Loading conversation…</div>}
          {ws.messages.map((message, index) => <article className="message" key={index}>
            <span className={`message-icon ${message.role}`}>{message.role === 'assistant' ? <Mark size={20}/> : <UserRound size={17}/>}</span>
            <div className="message-content"><strong>{message.role === 'assistant' ? 'KAIROX' : 'You'}</strong>
              {message.role === 'assistant' ? <TaskResult result={message.result} onOpenCode={onOpenCode} onOpenWebsite={onOpenWebsite}/> : <p>{message.content}</p>}
            </div></article>)}
          {ws.busy && <div className="loading-line">Waiting for the backend response…</div>}<div ref={bottom}/>
        </div>
      </section>}
      <div className="compose-wrap"><Composer ws={ws} onSend={onSend}/></div>
      {!conversation && <section className="suggestions"><div className="section-label">Explore a task</div>
        <div className="prompt-grid">{prompts.map(([Icon, title, description, prompt]) => <motion.button className="prompt-card" key={title}
          whileHover={reduced ? undefined : { y: -2 }} whileTap={reduced ? undefined : { scale: .99 }}
          transition={{ duration: .18 }} onClick={() => ws.setDraft(prompt)}>
          <span className="prompt-icon"><Icon size={19}/></span><span><strong>{title}</strong><small>{description}</small></span></motion.button>)}</div></section>}
    </main><ActivityPanel activity={ws.activity} busy={ws.busy}/></div>
  </div>;
}
