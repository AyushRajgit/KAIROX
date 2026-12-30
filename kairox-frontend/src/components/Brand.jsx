import { useId } from 'react';

export function Mark({ size = 36, className = '' }) {
  const id = useId().replace(/:/g, '');
  return <svg className={className} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={`${id}-metal`} x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f4f7fb"/><stop offset=".28" stopColor="#aab9c9"/>
        <stop offset=".49" stopColor="#f8fbff"/><stop offset=".72" stopColor="#8296ae"/><stop offset="1" stopColor="#d4e4f3"/>
      </linearGradient>
    </defs>
    <path d="M20 2.8 35 11.5v17L20 37.2 5 28.5v-17L20 2.8Z"
      stroke={`url(#${id}-metal)`} strokeWidth="1.45" strokeLinejoin="round"/>
    <path d="M11.8 11.9h5.3v8.3l7.7-8.3h6.3l-9.3 9.1 9.5 8.1h-7.1l-7.1-6.6v6.6h-5.3V11.9Z"
      fill={`url(#${id}-metal)`}/>
    <path d="m21.9 20.8 6.6-6.6" stroke="#64aaff" strokeWidth="1" strokeLinecap="round"/>
  </svg>;
}

export function Brand() {
  return <div className="brand"><span className="brand-mark"><Mark size={36}/></span><span>KAIROX</span></div>;
}
