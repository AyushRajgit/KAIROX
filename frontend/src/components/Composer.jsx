import { useRef } from 'react';
import { ArrowUp, Paperclip, X } from 'lucide-react';
export function Composer({ ws, onSend }) {
  const input = useRef(null);
  function keyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault(); if (!ws.busy && ws.draft.trim()) onSend();
    }
  }
  return <div className="composer">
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
