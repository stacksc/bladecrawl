import { useId } from "react";

/** A polished knife drawn in SVG: steel blade with a bevelled edge and fuller, brass guard, riveted handle, and a slow glint that sweeps along the steel. */
export function Blade({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const blade = "M70 14 C104 56 136 118 136 206 L136 336 L64 336 L64 206 C64 126 66 62 70 14 Z";
  return (
    <svg className={className} viewBox="0 0 200 600" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}s`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#475569" /><stop offset=".18" stopColor="#cbd5e1" /><stop offset=".34" stopColor="#64748b" />
          <stop offset=".5" stopColor="#f8fafc" /><stop offset=".68" stopColor="#94a3b8" /><stop offset=".86" stopColor="#e2e8f0" /><stop offset="1" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#94a3b8" /></linearGradient>
        <linearGradient id={`${id}h`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#1c1410" /><stop offset=".45" stopColor="#5b3a22" /><stop offset="1" stopColor="#1c1410" /></linearGradient>
        <linearGradient id={`${id}g`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#92651f" /><stop offset=".5" stopColor="#fde68a" /><stop offset="1" stopColor="#92651f" /></linearGradient>
        <linearGradient id={`${id}w`} x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <clipPath id={`${id}c`}><path d={blade} /></clipPath>
      </defs>
      {/* blade */}
      <path d={blade} fill={`url(#${id}s)`} />
      <path d="M70 14 C66 62 64 126 64 206 L64 336 L80 336 L80 206 C80 130 78 66 74 26 Z" fill={`url(#${id}b)`} opacity=".55" />
      <path d="M104 70 L104 322" stroke="#0f172a" strokeOpacity=".28" strokeWidth="5" strokeLinecap="round" />
      <path d="M107 76 L107 318" stroke="#fff" strokeOpacity=".5" strokeWidth="1.5" strokeLinecap="round" />
      <g clipPath={`url(#${id}c)`}><rect className="blade-glint" x="-60" y="0" width="60" height="360" fill={`url(#${id}w)`} /></g>
      {/* guard */}
      <rect x="52" y="336" width="96" height="16" rx="6" fill={`url(#${id}g)`} />
      {/* handle */}
      <path d="M68 352 L132 352 L128 560 Q100 590 72 560 Z" fill={`url(#${id}h)`} />
      <path d="M78 358 L82 556" stroke="#fff" strokeOpacity=".12" strokeWidth="3" />
      {[400, 470, 530].map((y) => <circle key={y} cx="100" cy={y} r="6" fill={`url(#${id}g)`} />)}
      <rect x="64" y="560" width="72" height="8" rx="4" fill={`url(#${id}g)`} transform="translate(0 4)" opacity="0" />
    </svg>
  );
}
