export function SoundWaveLeft({ height = 220 }: { height?: number }) {
  return (
    <svg
      className="sound-waves"
      aria-hidden="true"
      width="96"
      height={height}
      viewBox="0 0 96 260"
      fill="none"
      stroke="var(--gold-stroke)"
      strokeLinecap="round"
    >
      <path className="wave-1" d="M86 70 Q60 130 86 190" strokeWidth="4" />
      <path className="wave-2" d="M58 44 Q20 130 58 216" strokeWidth="3" />
      <path className="wave-3" d="M30 18 Q-18 130 30 242" strokeWidth="2" />
    </svg>
  );
}

export function SoundWaveRight({ height = 220 }: { height?: number }) {
  return (
    <svg
      className="sound-waves"
      aria-hidden="true"
      width="96"
      height={height}
      viewBox="0 0 96 260"
      fill="none"
      stroke="var(--gold-stroke)"
      strokeLinecap="round"
    >
      <path className="wave-1" d="M10 70 Q36 130 10 190" strokeWidth="4" />
      <path className="wave-2" d="M38 44 Q76 130 38 216" strokeWidth="3" />
      <path className="wave-3" d="M66 18 Q114 130 66 242" strokeWidth="2" />
    </svg>
  );
}
