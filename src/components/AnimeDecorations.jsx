export default function AnimeDecorations() {
  return (
    <div className="anime-decorations" aria-hidden="true">
      {/* Dolphin */}
      <svg className="deco deco--dolphin" viewBox="0 0 64 64" width="48" height="48">
        <path d="M8 32 Q12 20 24 22 Q30 14 40 18 Q48 12 56 20 Q60 28 54 34 Q48 40 40 36 Q32 42 24 38 Q16 44 8 36 Z" fill="var(--primary)" opacity="0.35" />
        <circle cx="50" cy="22" r="1.5" fill="#fff" />
        <path d="M4 30 Q0 26 4 22" stroke="var(--primary)" strokeWidth="2" fill="none" opacity="0.35" />
      </svg>
      {/* Turtle */}
      <svg className="deco deco--turtle" viewBox="0 0 64 64" width="44" height="44">
        <ellipse cx="32" cy="32" rx="16" ry="12" fill="var(--primary-2)" opacity="0.3" />
        <circle cx="32" cy="32" r="8" fill="var(--primary)" opacity="0.25" />
        <ellipse cx="14" cy="30" rx="6" ry="4" fill="var(--primary-2)" opacity="0.3" />
        <circle cx="14" cy="28" r="1.5" fill="#fff" />
        <ellipse cx="50" cy="30" rx="6" ry="4" fill="var(--primary-2)" opacity="0.3" />
        <ellipse cx="32" cy="48" rx="5" ry="3" fill="var(--primary-2)" opacity="0.3" />
        <ellipse cx="32" cy="16" rx="5" ry="3" fill="var(--primary-2)" opacity="0.3" />
      </svg>
      {/* Boat */}
      <svg className="deco deco--boat" viewBox="0 0 64 64" width="52" height="52">
        <path d="M8 44 L56 44 L50 52 L14 52 Z" fill="var(--primary)" opacity="0.35" />
        <rect x="30" y="16" width="3" height="28" fill="var(--text-muted)" opacity="0.4" />
        <path d="M33 16 L33 34 L52 26 Z" fill="var(--accent)" opacity="0.35" />
        <path d="M30 16 L30 34 L14 26 Z" fill="var(--accent)" opacity="0.25" />
      </svg>
      {/* Cat */}
      <svg className="deco deco--cat" viewBox="0 0 64 64" width="40" height="40">
        <circle cx="32" cy="36" r="14" fill="var(--primary-2)" opacity="0.3" />
        <polygon points="20,24 24,12 28,24" fill="var(--primary-2)" opacity="0.3" />
        <polygon points="36,24 40,12 44,24" fill="var(--primary-2)" opacity="0.3" />
        <circle cx="27" cy="34" r="2" fill="#fff" opacity="0.6" />
        <circle cx="37" cy="34" r="2" fill="#fff" opacity="0.6" />
        <ellipse cx="32" cy="40" rx="2" ry="1.5" fill="var(--primary)" opacity="0.3" />
      </svg>
    </div>
  );
}
