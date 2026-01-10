export function EcoluxLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 40"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ecolux Logo"
    >
      <defs>
        <linearGradient id="red-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.7 }} />
        </linearGradient>
      </defs>
      <rect x="20" y="8" width="80" height="6" fill="url(#red-gradient)" rx="3" />
      <path
        d="M20,20 C10,20 10,32 20,32 L80,32 C90,32 90,20 80,20 L20,20 Z"
        fill="hsl(var(--muted-foreground))"
        transform="translate(10, 0) scale(0.9)"
      />
    </svg>
  );
}
