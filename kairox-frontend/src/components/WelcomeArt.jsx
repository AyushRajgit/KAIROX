import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mark } from './Brand';

// Original liquid-metal artwork. Motion is decorative at rest and responds to
// the real request state supplied by the workspace.
export function SymbioteCore({ active = false, compact = false }) {
  const id = useId().replace(/:/g, '');
  const reduced = useReducedMotion();
  const paint = name => `url(#${id}-${name})`;
  const breathe = reduced ? undefined : { scale: active ? [1, 1.045, 1] : [1, 1.018, 1] };
  const drift = reduced ? undefined : { y: active ? [0, -2, 0] : [0, 1.5, 0] };
  return <svg className={`symbiote-svg ${compact ? 'compact-core' : ''}`}
    viewBox={compact ? '258 14 284 215' : '0 0 800 240'}
    preserveAspectRatio="xMidYMid meet" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-aura`}>
        <stop stopColor="#2966b2" stopOpacity={active ? '.4' : '.22'}/>
        <stop offset=".52" stopColor="#18385f" stopOpacity=".13"/><stop offset="1" stopColor="#0b1420" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={`${id}-ribbon`} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor="#080b10"/><stop offset=".2" stopColor="#343b45"/>
        <stop offset=".32" stopColor="#11171f"/><stop offset=".56" stopColor="#05080d"/>
        <stop offset=".78" stopColor="#1c2631"/><stop offset=".87" stopColor="#465361"/><stop offset="1" stopColor="#090e15"/>
      </linearGradient>
      <linearGradient id={`${id}-edge`} x1="0" y1="0" x2="1" y2=".25">
        <stop stopColor="#35404e" stopOpacity=".15"/><stop offset=".32" stopColor="#b8c9dc" stopOpacity=".75"/>
        <stop offset=".53" stopColor="#e3edf6"/><stop offset=".72" stopColor="#6d8cac" stopOpacity=".7"/>
        <stop offset="1" stopColor="#314354" stopOpacity=".2"/>
      </linearGradient>
      <radialGradient id={`${id}-body`} cx=".34" cy=".22" r=".82">
        <stop stopColor="#748393"/><stop offset=".1" stopColor="#333e4c"/>
        <stop offset=".25" stopColor="#121a25"/><stop offset=".48" stopColor="#060a11"/>
        <stop offset=".72" stopColor="#0a1019"/><stop offset=".88" stopColor="#283646"/><stop offset="1" stopColor="#070b11"/>
      </radialGradient>
      <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#e0e8f1" stopOpacity=".78"/><stop offset=".32" stopColor="#8295aa" stopOpacity=".34"/>
        <stop offset="1" stopColor="#25374a" stopOpacity="0"/>
      </linearGradient>
      <linearGradient id={`${id}-energy`} x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#c4e3ff"/><stop offset=".36" stopColor="#5aa8ff"/>
        <stop offset=".72" stopColor="#245b9d"/><stop offset="1" stopColor="#153359"/>
      </linearGradient>
      <filter id={`${id}-blur`} x="-40%" y="-60%" width="180%" height="220%">
        <feGaussianBlur stdDeviation="4"/>
      </filter>
    </defs>
    <ellipse cx="400" cy="119" rx="235" ry="118" fill={paint('aura')}/>
    <motion.g animate={drift} transition={{ duration: active ? 3.2 : 8, repeat: Infinity, ease: 'easeInOut' }}>
      <g fill={paint('ribbon')} stroke="#29333f" strokeWidth=".65">
        <path d="M370 85C324 65 302 92 263 78 214 60 194 34 142 40 87 46 62 74 0 56 45 86 93 62 140 61 190 59 216 91 258 105 302 121 337 100 370 122Z"/>
        <path d="M365 120C318 101 279 118 238 146 196 174 166 174 122 159 75 143 43 147 0 166 43 158 75 164 115 181 169 204 207 196 253 166 291 141 324 139 365 153Z"/>
        <path d="M438 85C488 62 514 85 552 69 599 49 621 36 664 44 717 54 754 82 800 57 763 94 714 75 667 66 620 57 596 77 555 96 516 115 477 103 439 122Z"/>
        <path d="M438 130C484 112 519 123 558 146 607 175 644 178 691 161 735 145 771 142 800 155 762 151 732 163 695 180 648 200 599 195 550 166 507 140 479 143 438 157Z"/>
        <path d="M282 87C247 78 225 56 196 49 157 39 124 48 96 39 131 55 156 47 189 58 228 71 241 91 282 99Z"/>
        <path d="M539 151C571 166 588 192 628 198 654 202 685 193 713 199 682 186 654 196 626 188 591 179 574 153 539 141Z"/>
      </g>
      <g fill="none" stroke={paint('edge')} strokeLinecap="round">
        <path d="M5 58C51 80 94 48 141 46 194 42 218 71 263 87 302 101 334 77 363 99" strokeWidth="2.1" opacity=".86"/>
        <path d="M9 163C55 149 81 151 123 166 167 182 201 178 240 151 282 123 322 109 360 132" strokeWidth="1.9" opacity=".75"/>
        <path d="M445 99C487 72 518 92 555 77 600 57 625 43 665 50 712 59 757 87 798 60" strokeWidth="2.1" opacity=".85"/>
        <path d="M445 139C491 121 521 132 557 153 604 180 648 188 694 169 738 152 770 147 797 155" strokeWidth="1.9" opacity=".76"/>
        <path d="M105 42C154 52 171 42 199 54M560 157C586 175 599 190 631 194" strokeWidth="1.2" opacity=".55"/>
      </g>
      <g fill="none" stroke={paint('energy')} strokeLinecap="round" opacity=".52">
        <path d="M149 77C207 86 232 107 276 101 309 97 327 96 345 105" strokeWidth="1"/>
        <path d="M474 137C516 136 539 158 576 170" strokeWidth="1"/>
      </g>
    </motion.g>
    <g transform="translate(400 120) scale(1.28) translate(-400 -120)">
    <motion.g style={{ transformOrigin: '400px 120px' }} animate={breathe}
      transition={{ duration: active ? 2.6 : 6.5, repeat: Infinity, ease: 'easeInOut' }}>
      <path d="M399 48C418 45 431 56 445 65 461 76 466 93 465 109 470 124 462 139 453 154 442 172 427 184 408 185 390 190 374 180 358 171 340 160 335 144 337 126 331 109 339 90 348 76 360 59 379 49 399 48Z"
        fill={paint('body')} stroke={paint('edge')} strokeWidth="1.1"/>
      <path d="M346 104C350 78 372 57 397 55 416 53 428 59 438 69 419 62 401 64 385 70 369 77 357 88 346 104Z"
        fill={paint('sheen')} opacity=".84"/>
      <path d="M353 94C365 72 387 59 408 61" fill="none" stroke="#d6e2ee" strokeWidth="1.5" strokeLinecap="round" opacity=".63"/>
      <path d="M348 111C355 96 366 87 376 83 390 76 398 76 410 71 399 81 388 83 378 88 367 94 356 101 348 111Z"
        fill={paint('sheen')} opacity=".48"/>
      <path d="M446 82C459 105 455 131 441 151 429 168 413 177 394 178 416 169 430 157 439 139 449 119 452 99 446 82Z"
        fill={paint('sheen')} opacity=".49"/>
      <path d="M343 128C349 150 362 166 384 175M451 103C456 123 444 145 431 157" fill="none"
        stroke="#94a9c0" strokeWidth="1.1" strokeLinecap="round" opacity=".43"/>
      <g fill="none" stroke={paint('energy')} strokeLinecap="round" strokeLinejoin="round">
        <path d="M356 118C363 110 370 103 379 99L390 84 406 78 418 72" strokeWidth="1.5" opacity=".8"/>
        <path d="m359 132 13 6 11 17 16 7 10 13M420 94l14 8 8 14-6 17-14 11" strokeWidth="1.4" opacity=".76"/>
        <path d="m372 138 11-8 7-10m44-18 10-5m-61 58 2 12" strokeWidth=".8" opacity=".65"/>
        <path d="M350 123c9-6 15-6 21-14m49 42c8-3 17-12 22-20M392 84l-5-7-7-4" strokeWidth="1" opacity=".64"/>
      </g>
      <g fill="#80bcff">
        <circle cx="379" cy="99" r="1.8"/><circle cx="406" cy="78" r="1.5"/>
        <circle cx="434" cy="102" r="1.8"/><circle cx="383" cy="155" r="1.6"/><circle cx="436" cy="133" r="1.5"/>
      </g>
      {active && <motion.path d="M356 118C363 110 370 103 379 99L390 84 406 78 418 72M420 94l14 8 8 14-6 17-14 11"
        fill="none" stroke="#69b4ff" strokeWidth="3" filter={paint('blur')}
        animate={reduced ? undefined : { opacity: [.25, .85, .25] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}/>}
      <g transform="translate(378 98)"><Mark size={44}/></g>
    </motion.g>
    </g>
  </svg>;
}

export function WelcomeArt({ active = false }) {
  return <div className="welcome-art" aria-hidden="true">
    <div className="core-grain"/>
    <SymbioteCore active={active}/>
    <div className="core-caption"><span className="core-caption-line"/>NEURAL CORE</div>
  </div>;
}
