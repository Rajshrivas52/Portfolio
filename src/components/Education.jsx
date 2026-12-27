import { BookOpen, GraduationCap } from 'lucide-react';
import { education } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const iconMap = {
  'grad-cap': GraduationCap,
  book: BookOpen,
};

function EducationCard({ item, index }) {
  const ref = useReveal();
  const Icon = iconMap[item.sticker] || GraduationCap;

  return (
    <article
      ref={ref}
      className="reveal relative rounded-3xl border border-ink/10 bg-cream p-6 sm:p-8 shadow-card"
    >
      <div
        className={`absolute -top-5 -left-3 sm:-left-5 w-14 h-14 rounded-full bg-moss flex items-center justify-center text-cream shadow-stamp ${
          index % 2 === 0 ? '-rotate-2.5' : 'rotate-2.5'
        }`}
        aria-hidden="true"
      >
        <Icon size={26} />
      </div>

      <div className="pl-6">
        <h3 className="font-display text-2xl sm:text-3xl text-ink leading-snug">
          {item.degree}
        </h3>
        <p className="text-marigold-dark font-medium mt-1">{item.school}</p>
        <p className="font-mono text-sm text-inkSoft mt-2">
          {item.period ? `${item.period} · ${item.detail}` : item.detail}
        </p>
      </div>
    </article>
  );
}

export function Education() {
  return (
    <section id="education" className="py-24 px-4 bg-paperDim/60">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          stamp="school notes"
          stampIndex={3}
          tone="moss"
          title="Education"
        />
        <div className="space-y-10">
          {education.map((item, idx) => (
            <EducationCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
