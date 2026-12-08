type LogoProps = {
  className?: string;
  title?: string;
};

// Vector redraw of the 99 Foodies Hub badge: dark disc, thin gold ring,
// yellow "99" and "Hub", red-orange "Foodies" with a fork and spoon.
export function Logo({ className, title = "99 Foodies Hub" }: LogoProps) {
  const script = { fontFamily: "var(--font-lobster), cursive" };

  return (
    <svg
      viewBox="-16 -6 272 252"
      role="img"
      aria-label={title}
      className={className}
      overflow="visible"
    >
      <circle cx="120" cy="120" r="106" fill="#140b07" />
      <circle cx="120" cy="120" r="101" fill="none" stroke="#e9bf4a" strokeWidth="2.4" />

      <g transform="rotate(-7 120 120)">
        <text x="132" y="86" textAnchor="middle" fontSize="66" fill="#f2c84b" style={script}>
          99
        </text>
        <text
          x="116"
          y="146"
          textAnchor="middle"
          fontSize="74"
          fill="#d9542b"
          style={script}
          letterSpacing="-1"
        >
          Foodies
        </text>

        {/* fork: handle runs left, tines point right */}
        <g fill="#d9542b">
          <rect x="104" y="160" width="62" height="5" rx="2.5" />
          <path d="M164 156.5h10.5c4 0 6.5 2.6 6.5 6s-2.5 6-6.5 6H164z" />
          <rect x="180" y="155.2" width="15" height="2.4" rx="1.2" />
          <rect x="180" y="161.3" width="16" height="2.4" rx="1.2" />
          <rect x="180" y="167.4" width="15" height="2.4" rx="1.2" />
        </g>

        <text x="142" y="202" textAnchor="middle" fontSize="40" fill="#f2c84b" style={script}>
          Hub
        </text>

        {/* spoon: bowl on the left, handle runs right */}
        <g fill="#d9542b">
          <ellipse cx="102" cy="214" rx="13" ry="8" />
          <rect x="110" y="211.6" width="62" height="5" rx="2.5" />
        </g>
      </g>
    </svg>
  );
}
