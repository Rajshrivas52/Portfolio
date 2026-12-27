const rotations = ['-rotate-2.5', '-rotate-1.5', 'rotate-1.5', 'rotate-2.5'];

const tones = {
  marigold: 'border-marigold text-marigold-dark',
  moss: 'border-moss text-moss-dark',
  coral: 'border-coral text-coral',
  ink: 'border-ink text-ink',
};

export function StampBadge({ label, icon, index = 0, tone = 'marigold' }) {
  const rotation = rotations[index % rotations.length];
  const colorClass = tones[tone] || tones.marigold;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border-2 ${colorClass} bg-cream/70 px-4 py-1.5 shadow-stamp ${rotation} select-none`}
    >
      {icon && <span aria-hidden="true">{icon}</span>}
      <span className="stamp text-xl leading-none tracking-wide">{label}</span>
    </span>
  );
}
