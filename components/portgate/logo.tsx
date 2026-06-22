export function Logo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="32" height="32" rx="9" fill="#00C896" />
      {/* gate posts */}
      <rect x="7" y="9" width="2.6" height="15" rx="1.3" fill="#0A2540" />
      <rect x="22.4" y="9" width="2.6" height="15" rx="1.3" fill="#0A2540" />
      {/* gate beam */}
      <rect x="7" y="9" width="18" height="2.6" rx="1.3" fill="#0A2540" />
      {/* anchor */}
      <circle cx="16" cy="14.6" r="1.7" fill="#0A2540" />
      <rect x="15.1" y="15.6" width="1.8" height="7" rx="0.9" fill="#0A2540" />
      <path
        d="M11 19.2c0 3 2.3 4.6 5 4.6s5-1.6 5-4.6"
        stroke="#0A2540"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="12.4" y="17.4" width="7.2" height="1.8" rx="0.9" fill="#0A2540" />
    </svg>
  )
}
