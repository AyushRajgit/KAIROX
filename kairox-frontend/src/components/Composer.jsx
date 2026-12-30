import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Paperclip, X } from 'lucide-react';
export function Composer({ ws, onSend }) {
  const input = useRef(null);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  function keyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault(); if (!ws.busy && ws.draft.trim()) onSend();
    }
  }
  return <div className="composer" onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <svg className="composer-filament" viewBox="0 0 600 12" preserveAspectRatio="none" aria-hidden="true">
      <motion.path d="M0 7C85 7 120 2 188 3S285 9 351 6 461 1 600 5" fill="none"
        stroke={focused ? '#78b6ff' : '#70859d'} strokeWidth="1"
        animate={focused && !reduced ? { opacity: [.45, 1, .45], pathLength: [.75, 1, .75] } : { opacity: focused ? .8 : .35 }}
        transition={{ duration: 3, repeat: focused && !reduced ? Infinity : 0, ease: 'easeInOut' }}/>
    </svg>
    <label className="sr-only" htmlFor="prompt">Message KAIROX</label>
    <textarea id="prompt" value={ws.draft} onChange={e => ws.setDraft(e.target.value)} onKeyDown={keyDown}
      disabled={ws.busy || ws.loading} placeholder="Ask KAIROX to do something..." rows={3}/>
    {ws.attachments.length > 0 && <div className="attachment-list">{ws.attachments.map((file, index) =>
      <span key={index}><Paperclip size={13}/>{file.name}<button aria-label={`Remove ${file.name}`} onClick={() => ws.setAttachments(a => a.filter((_, i) => i !== index))}><X size={13}/></button></span>)}</div>}
    <div className="composer-actions">
      <div><input ref={input} type="file" multiple className="sr-only" tabIndex={-1} onChange={e => {
        ws.setAttachments(a => [...a, ...Array.from(e.target.files)]); e.target.value = '';
      }}/><button className="attach-btn" onClick={() => input.current?.click()} disabled={ws.busy} title="Select local attachments"><Paperclip size={17}/>Attach</button></div>
      <div className="send-group"><span>Enter to send</span><button className="send-btn" onClick={onSend} disabled={!ws.draft.trim() || ws.busy || ws.loading} aria-label="Send request">
        {ws.busy ? 'Processing' : 'Send'}<ArrowUp size={16}/></button></div>
    </div>
  </div>;
}
