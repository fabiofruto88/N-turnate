export function PortIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 420"
      className={className}
      role="img"
      aria-label="Ilustración de una tractomula entrando a un puerto con barcos de fondo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#143a5e" />
          <stop offset="100%" stopColor="#0a2540" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0e3553" />
          <stop offset="100%" stopColor="#0a2540" />
        </linearGradient>
      </defs>

      {/* backdrop */}
      <rect x="0" y="0" width="520" height="420" rx="24" fill="url(#sky)" />

      {/* water */}
      <rect x="0" y="250" width="520" height="170" fill="url(#sea)" />
      <g stroke="#1d4a6e" strokeWidth="2" opacity="0.6">
        <line x1="30" y1="278" x2="120" y2="278" />
        <line x1="160" y1="296" x2="250" y2="296" />
        <line x1="320" y1="282" x2="420" y2="282" />
        <line x1="60" y1="312" x2="180" y2="312" />
      </g>

      {/* container ship */}
      <g className="pg-float">
        <rect x="300" y="206" width="170" height="46" rx="6" fill="#0e3553" />
        <path d="M300 252 L470 252 L452 274 L318 274 Z" fill="#0b2c47" />
        {/* containers */}
        <rect x="312" y="178" width="28" height="28" fill="#00c896" />
        <rect x="344" y="178" width="28" height="28" fill="#e2e8f0" />
        <rect x="376" y="178" width="28" height="28" fill="#00c896" />
        <rect x="408" y="178" width="28" height="28" fill="#7dd3c0" />
        <rect x="328" y="150" width="28" height="28" fill="#e2e8f0" />
        <rect x="360" y="150" width="28" height="28" fill="#00c896" />
        <rect x="392" y="150" width="28" height="28" fill="#e2e8f0" />
      </g>

      {/* crane */}
      <g stroke="#2a5b82" strokeWidth="6" fill="none" strokeLinecap="round">
        <line x1="120" y1="250" x2="120" y2="120" />
        <line x1="120" y1="120" x2="230" y2="120" />
        <line x1="120" y1="150" x2="200" y2="150" />
      </g>
      <line
        x1="200"
        y1="120"
        x2="200"
        y2="172"
        stroke="#00c896"
        strokeWidth="3"
      />
      <rect x="188" y="172" width="24" height="18" fill="#00c896" />

      {/* gate / checkpoint */}
      <rect x="44" y="150" width="10" height="115" rx="3" fill="#cbd5e1" />
      <rect x="150" y="150" width="10" height="115" rx="3" fill="#cbd5e1" />
      <rect x="44" y="150" width="116" height="12" rx="4" fill="#00c896" />
      <rect x="92" y="150" width="20" height="60" rx="4" fill="#0a2540" />

      {/* road */}
      <rect x="0" y="300" width="520" height="120" fill="#0c2c46" />
      <g stroke="#00c896" strokeWidth="4" strokeDasharray="22 18" opacity="0.7">
        <line x1="0" y1="360" x2="520" y2="360" />
      </g>

      {/* truck driving in */}
      <g
        style={{ animation: 'pg-truck-drive 3.4s ease-in-out infinite alternate' }}
      >
        {/* trailer */}
        <rect x="60" y="300" width="150" height="60" rx="6" fill="#e2e8f0" />
        <rect x="70" y="310" width="130" height="40" rx="3" fill="#f7f8fa" />
        <line
          x1="135"
          y1="310"
          x2="135"
          y2="350"
          stroke="#cbd5e1"
          strokeWidth="3"
        />
        {/* cab */}
        <path
          d="M214 312 h44 a8 8 0 0 1 8 8 v40 h-52 Z"
          fill="#00c896"
        />
        <rect x="246" y="320" width="20" height="18" rx="3" fill="#0a2540" />
        {/* wheels */}
        <circle cx="96" cy="366" r="13" fill="#0a2540" />
        <circle cx="96" cy="366" r="5" fill="#94a3b8" />
        <circle cx="170" cy="366" r="13" fill="#0a2540" />
        <circle cx="170" cy="366" r="5" fill="#94a3b8" />
        <circle cx="246" cy="366" r="13" fill="#0a2540" />
        <circle cx="246" cy="366" r="5" fill="#94a3b8" />
        {/* headlight beam */}
        <path d="M266 348 l40 -6 v18 l-40 -4 Z" fill="#00c896" opacity="0.25" />
      </g>
    </svg>
  )
}
