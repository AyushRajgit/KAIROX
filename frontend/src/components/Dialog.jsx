import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
export function Dialog({ title, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current; element.showModal();
    return () => element.close();
  }, []);
  return <dialog ref={ref} className="dialog" onCancel={onClose}>
    <div className="dialog-head"><h2>{title}</h2><button className="icon-btn" aria-label="Close dialog" onClick={onClose}><X size={18}/></button></div>
    {children}
  </dialog>;
}
export function ProfileDialog({ email, onSave, onClose }) {
  const input = useRef(null);
  return <Dialog title="Workspace profile" onClose={onClose}>
    <p className="muted">Your email identifies your conversations in the KAIROX backend.</p>
    <form className="form-stack" onSubmit={e => { e.preventDefault(); if (onSave(input.current.value)) onClose(); }}>
      <label htmlFor="profile-email">Workspace email</label><input id="profile-email" ref={input} type="email" required defaultValue={email} placeholder="you@example.com"/>
      <button className="primary" type="submit">Save profile</button>
    </form>
  </Dialog>;
}
