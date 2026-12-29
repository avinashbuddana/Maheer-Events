import type { HeroTheme } from "./themes";

// Lightweight illustrated scene used while loading, without WebGL, and for reduced motion.
export default function SceneFallback({ theme }: { theme: HeroTheme }) {
  return (
    <svg className="hero-illustration" viewBox="0 0 600 560" aria-hidden="true">
      <defs>
        <linearGradient id="hero-gold" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff2cc" /><stop offset=".32" stopColor="#b97946" />
          <stop offset=".55" stopColor="#fce3aa" /><stop offset="1" stopColor="#a8663f" />
        </linearGradient>
        <linearGradient id="hero-ivory" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fffaf1" /><stop offset="1" stopColor="#d6a69b" />
        </linearGradient>
        <radialGradient id="hero-pearl"><stop stopColor="#fffdf7" /><stop offset=".65" stopColor="#f2ddd0" /><stop offset="1" stopColor="#bc8b80" /></radialGradient>
      </defs>
      <ellipse cx="305" cy="484" rx="207" ry="30" fill="#a96e6250" />
      <path d="M105 435 Q305 375 505 435 L505 455 Q305 520 105 455Z" fill="url(#hero-gold)" />
      <ellipse cx="305" cy="435" rx="200" ry="48" fill="url(#hero-ivory)" />
      {theme === "wedding" ? <>
        <path d="M173 406 V226 A132 132 0 0 1 437 226 V406" fill="#fff6ec55" stroke="url(#hero-gold)" strokeWidth="12" />
        <path d="M188 213 Q212 265 190 391 M422 213 Q394 265 418 391" fill="none" stroke="#f5c4c3" strokeWidth="22" opacity=".85" />
        <ellipse cx="275" cy="343" rx="65" ry="35" transform="rotate(-35 275 343)" fill="none" stroke="url(#hero-gold)" strokeWidth="13" />
        <ellipse cx="341" cy="342" rx="65" ry="35" transform="rotate(35 341 342)" fill="none" stroke="url(#hero-gold)" strokeWidth="13" />
        {[0,1,2,3,4,5,6].map(i => <circle key={i} cx={155+i*13} cy={405+Math.sin(i)*10} r={9+i%3*3} fill="url(#hero-pearl)" />)}
      </> : theme === "birthday" ? <>
        {[[205,162,"#e89da6"],[277,122,"#e7b95d"],[358,150,"#9caf88"]].map(([x,y,c],i) => <g key={i}>
          <path d={`M${x} ${Number(y)+42} Q${Number(x)+20} 280 294 390`} fill="none" stroke="#b48b69" />
          <ellipse cx={Number(x)} cy={Number(y)} rx="37" ry="48" fill={String(c)} />
          <ellipse cx={Number(x)-13} cy={Number(y)-18} rx="8" ry="15" fill="#fff6" />
        </g>)}
        <rect x="220" y="325" width="140" height="80" rx="8" fill="url(#hero-ivory)" />
        <rect x="239" y="293" width="102" height="36" rx="7" fill="#f3b5ba" />
        <path d="M290 260 V294" stroke="url(#hero-gold)" strokeWidth="7" />
      </> : <>
        <path d="M200 270 L300 220 410 270 310 326Z M200 270 V363 L310 419 V326Z M310 326 L410 270 V363 L310 419Z" fill="#9caf8866" stroke="url(#hero-gold)" strokeWidth="4" />
        <path d="M150 406 L445 406 M180 386 L420 386 M210 365 L390 365 M190 421 L260 345 M255 433 L290 345 M330 433 L325 345 M405 421 L360 345" stroke="#ad8569" opacity=".6" />
        <path d="M290 158 L270 195 310 195Z" fill="url(#hero-gold)" />
      </>}
    </svg>
  );
}
