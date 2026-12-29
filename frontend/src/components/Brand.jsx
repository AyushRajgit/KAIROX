export function Mark({ size = 36, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <path d="M20 2.5 35.2 11.2v17.6L20 37.5 4.8 28.8V11.2L20 2.5Z" stroke="currentColor" strokeWidth="1.8"/>
    <path d="M12 12h5.1v8.1l8-8.1h6.2l-9.2 9.1 9.4 8.1h-6.8l-7.6-6.9v6.9H12V12Z" fill="currentColor"/>
  </svg>;
}
export function Brand() {
  return <div className="brand"><span className="brand-mark"><Mark size={36}/></span><span>KAIROX</span></div>;
}
