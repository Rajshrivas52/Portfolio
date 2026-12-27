import { useReveal } from '../hooks/useReveal';
import { StampBadge } from './StampBadge';

export function SectionHeader({
  stamp,
  stampIndex = 0,
  tone = 'marigold',
  title,
  subtitle,
  align = 'left',
}) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal flex flex-col ${
        align === 'center' ? 'text-center items-center' : 'text-left items-start'
      } gap-4 mb-12`}
    >
      <StampBadge label={stamp} index={stampIndex} tone={tone} />
      <h2 className="font-display text-4xl sm:text-5xl text-ink leading-none">
        {title}
      </h2>
      {subtitle && (
        <p className="text-inkSoft text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
