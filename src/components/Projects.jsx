import { ExternalLink } from 'lucide-react';
import { projects } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';
import { ProjectVisual } from './ProjectVisual';

function ProjectCard({ item }) {
  const ref = useReveal();

  return (
    <article
      ref={ref}
      className="reveal group rounded-3xl overflow-hidden border border-ink/10 bg-cream shadow-card hover:shadow-lift transition-shadow flex flex-col"
    >
      <ProjectVisual type={item.visual} badge={item.badge} />

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h3 className="font-display text-2xl text-ink leading-snug">
            {item.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 mt-1">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 rounded-full bg-marigold/10 text-marigold-dark border border-marigold/30"
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="text-inkSoft mb-4 leading-relaxed">{item.summary}</p>

        <ul className="space-y-2 mb-5">
          {item.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex gap-2.5 text-sm text-ink/90 leading-relaxed"
            >
              <span
                className="text-moss-dark mt-0.5 flex-shrink-0"
                aria-hidden="true"
              >
                ▸
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {item.links?.length > 0 && (
          <div className="mt-auto pt-2 flex flex-wrap gap-3">
            {item.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-marigold-dark hover:underline transition-colors"
              >
                {link.label}
                <ExternalLink size={13} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          stamp="the builds"
          stampIndex={2}
          tone="moss"
          title="Projects"
        />
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
