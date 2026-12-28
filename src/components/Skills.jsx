import { skillGroups } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

const paletteCycle = ['marigold', 'moss', 'coral'];

const pillStyles = {
  marigold: 'bg-marigold/10 text-marigold-dark border-marigold/30',
  moss: 'bg-moss/10 text-moss-dark border-moss/30',
  coral: 'bg-coral/10 text-coral border-coral/30',
};

function SkillGroupCard({ group, index }) {
  const ref = useReveal();
  const tone = paletteCycle[index % paletteCycle.length];

  return (
    <div
      ref={ref}
      className="reveal rounded-2xl border border-ink/10 bg-cream p-6"
    >
      <h3 className="stamp text-2xl text-ink mb-4 -rotate-1 inline-block">
        {group.category}
      </h3>
      {group.subgroups ? (
        <div className="space-y-4">
          {group.subgroups.map((subgroup) => (
            <div key={subgroup.label}>
              <p className="font-mono text-[11px] uppercase tracking-wide text-inkSoft mb-2">
                {subgroup.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {subgroup.items.map((skill) => (
                  <span
                    key={skill}
                    className={`font-mono text-xs px-3 py-1.5 rounded-full border ${pillStyles[tone]}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {group.items.map((skill) => (
            <span
              key={skill}
              className={`font-mono text-xs px-3 py-1.5 rounded-full border ${pillStyles[tone]}`}
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          stamp="the toolkit"
          stampIndex={0}
          tone="coral"
          title="Skills"
        />
        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <SkillGroupCard key={group.category} group={group} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
