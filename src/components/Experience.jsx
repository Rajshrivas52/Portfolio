import { experience } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

function ExperienceCard({ item, index }) {
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className="reveal relative rounded-3xl overflow-hidden border border-ink/10 shadow-card"
    >
      <div className="absolute inset-0">
        <div className="w-full h-full bg-dot-grid bg-dots opacity-40" />
        <div className="absolute inset-0 bg-cream/85" />
      </div>

      <div className="relative p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pr-16 sm:pr-20">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl text-ink">
              {item.role}
            </h3>
            <p className="text-marigold-dark font-medium mt-1">
              {item.company}
            </p>
          </div>
          <div className="text-left sm:text-right font-mono text-sm text-inkSoft">
            <div>{item.dates}</div>
            {item.location && <div>{item.location}</div>}
          </div>
        </div>

        <p className="text-inkSoft mb-4 leading-relaxed">{item.blurb}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 rounded-full bg-moss/10 text-moss-dark border border-moss/30"
            >
              {tech}
            </span>
          ))}
        </div>

        <ul className="space-y-2.5">
          {item.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex gap-3 text-ink/90 leading-relaxed"
            >
              <span
                className="text-marigold-dark mt-1 flex-shrink-0"
                aria-hidden="true"
              >
                ▸
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <span
        className={`stamp absolute top-4 right-4 sm:right-8 text-lg text-inkSoft/60 ${
          index % 2 === 0 ? '-rotate-2.5' : 'rotate-2.5'
        }`}
      >
        role {String(index + 1).padStart(2, '0')}
      </span>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 bg-paperDim/60">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          stamp="on the job"
          stampIndex={1}
          tone="marigold"
          title="Experience"
        />
        <div className="space-y-8">
          {experience.map((item, idx) => (
            <ExperienceCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
