"use client";

interface AnimatedAvatarProps {
  size?: number;
}

export default function AnimatedAvatar({ size = 36 }: AnimatedAvatarProps) {
  const r = size / 2;
  const uid = `av-${size}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ flexShrink: 0, display: "block" }}
      aria-label="Mussavvir Ratul avatar"
    >
      <defs>
        {/* Face gradient */}
        <radialGradient id={`${uid}-face`} cx="42%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4c1d95" />
        </radialGradient>

        {/* Outer ring gradient */}
        <linearGradient id={`${uid}-ring`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.9" />
          <stop offset="45%" stopColor="#e879f9" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* ── Face circle ── */}
      <circle cx={r} cy={r} r={r * 0.72} fill={`url(#${uid}-face)`} />

      {/* ── Simple face: eyes ── */}
      <circle cx={r * 0.75} cy={r * 0.88} r={r * 0.09} fill="white" opacity="0.95" />
      <circle cx={r * 1.25} cy={r * 0.88} r={r * 0.09} fill="white" opacity="0.95" />

      {/* ── Simple face: smile ── */}
      <path
        d={`M ${r * 0.72} ${r * 1.1} Q ${r} ${r * 1.28} ${r * 1.28} ${r * 1.1}`}
        stroke="white"
        strokeWidth={r * 0.08}
        strokeLinecap="round"
        fill="none"
        opacity="0.9"
      />

      {/* ── Orbiting ring ── */}
      <circle
        cx={r}
        cy={r}
        r={r * 0.88}
        stroke={`url(#${uid}-ring)`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray={`${r * 1.8} ${r * 0.9}`}
        fill="none"
        className="avatar-ring"
      />
    </svg>
  );
}
