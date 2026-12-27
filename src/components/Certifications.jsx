import { Award } from 'lucide-react';
import { certifications } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

function CertificationCard({ item }) {
  const ref = useReveal();

  return (
    <div ref={ref} className="reveal">
      <article className="bg-cream p-6 sm:p-8 rounded-sm shadow-lift -rotate-1 hover:rotate-0 transition-transform duration-300 border border-ink/10 max-w-3xl">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div className="flex items-start gap-4">
            <span
              className="w-12 h-12 rounded-full bg-coral/10 border-2 border-coral/30 text-coral flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <Award size={22} />
            </span>
            <div>
              <h3 className="font-hand text-3xl text-ink leading-tight">
                {item.title}
              </h3>
              <p className="text-marigold-dark font-medium mt-0.5">
                {item.issuer}
              </p>
            </div>
          </div>

          <span className="font-mono text-sm text-inkSoft bg-paperDim/70 px-3 py-1 rounded-full">
            {item.date}
          </span>
        </div>

        <p className="text-inkSoft leading-relaxed mb-5">{item.summary}</p>

        <div className="flex flex-wrap items-center gap-2">
          {item.highlights.map((topic) => (
            <span
              key={topic}
              className="font-mono text-xs px-3 py-1 rounded-full bg-marigold/10 text-marigold-dark border border-marigold/30"
            >
              {topic}
            </span>
          ))}
          <span className="font-mono text-xs text-coral ml-1">{item.tag}</span>
        </div>
      </article>
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="py-24 px-4 bg-paperDim/60">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          stamp="credentials"
          stampIndex={3}
          tone="coral"
          title="Certifications"
        />
        <div className="space-y-8">
          {certifications.map((item) => (
            <CertificationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
