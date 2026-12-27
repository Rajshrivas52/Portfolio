import { Mail, Phone } from 'lucide-react';
import { contactCopy, profile } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import { LinkedInIcon } from './Icons';

export function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="py-24 px-4 dot-grid">
      <div ref={ref} className="reveal mx-auto max-w-3xl text-center">
        <p className="stamp text-2xl text-marigold-dark -rotate-1 mb-3">
          {contactCopy.kicker}
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-ink leading-tight">
          {contactCopy.heading}
        </h2>
        <p className="text-inkSoft text-lg mt-4 leading-relaxed">
          {contactCopy.subtext}
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-ink text-cream px-6 py-3.5 font-medium hover:bg-marigold-dark transition-colors shadow-card"
          >
            <Mail size={18} />
            Email me
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-ink px-6 py-3.5 font-medium text-ink hover:bg-paperDim transition-colors"
          >
            <LinkedInIcon size={18} />
            LinkedIn
          </a>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-xs text-inkSoft">
          <span>{profile.email}</span>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-1 hover:text-ink transition-colors"
          >
            <Phone size={12} />
            {profile.phone}
          </a>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
