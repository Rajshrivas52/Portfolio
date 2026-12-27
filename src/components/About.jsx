import { profile } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const ref = useReveal();

  return (
    <section id="about" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          stamp="about me"
          stampIndex={0}
          tone="moss"
          title="A little more than a job title"
        />
        <div ref={ref} className="reveal space-y-5">
          {profile.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-lg text-inkSoft leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
