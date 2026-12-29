import { Mark } from './Brand';
export function WelcomeArt() {
  return <div className="welcome-art" aria-hidden="true">
    <svg viewBox="0 0 600 210" preserveAspectRatio="xMidYMid meet" className="art-svg">
      <defs>
        <radialGradient id="halo"><stop stopColor="#236ad0" stopOpacity=".42"/><stop offset="1" stopColor="#18428c" stopOpacity="0"/></radialGradient>
        <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#56b9f6"/><stop offset=".5" stopColor="#397df4"/><stop offset="1" stopColor="#334f94"/></linearGradient>
      </defs>
      <ellipse cx="300" cy="105" rx="240" ry="128" fill="url(#halo)"/>
      <g fill="none" stroke="url(#ring)">
        {[52,65,80,96].map((r,i) => <path key={r} d={Array.from({length:6},(_,n) => {
          const a = Math.PI/3*n-Math.PI/2; return `${n ? 'L' : 'M'}${300+Math.cos(a)*r} ${105+Math.sin(a)*r}`;
        }).join(' ')+' Z'} opacity={.65-i*.14} strokeWidth="1"/>)}
        <ellipse cx="300" cy="105" rx="170" ry="58" transform="rotate(-15 300 105)" opacity=".42"/>
        <ellipse cx="300" cy="105" rx="170" ry="58" transform="rotate(15 300 105)" opacity=".26"/>
        <path d="M0 105h206m188 0h206M90 46l124 34m172 0 124-34M90 165l124-35m172 0 124 35" opacity=".25"/>
      </g>
      <g fill="#65b6ff"><circle cx="143" cy="70" r="2.5"/><circle cx="458" cy="139" r="2.5"/><circle cx="219" cy="42" r="2"/><circle cx="382" cy="167" r="2"/></g>
    </svg>
    <div className="art-core"><Mark size={50}/></div>
  </div>;
}
