import { useEffect, useState } from 'react';
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  Phone,
  Play,
} from 'lucide-react';
import { profile } from '../data/content';
import { LinkedInIcon } from './Icons';

const linkIcons = {
  mail: Mail,
  linkedin: LinkedInIcon,
  phone: Phone,
  pin: MapPin,
};

function RoleTicker({ roles }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % roles.length),
      2400
    );
    return () => clearInterval(id);
  }, [roles.length]);

  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden align-bottom min-w-[280px] sm:min-w-[360px]">
      {roles.map((role, index) => (
        <span
          key={role}
          className={`absolute inset-0 transition-all duration-500 ${
            index === active
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-3'
          }`}
        >
          {role}
        </span>
      ))}
    </span>
  );
}

function IntroModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-ink/80 flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Intro video"
      onClick={onClose}
    >
      <div
        className="bg-cream rounded-2xl overflow-hidden max-w-2xl w-full shadow-lift"
        onClick={(e) => e.stopPropagation()}
      >
        {profile.youtubeIntroId ? (
          <div className="aspect-video">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${profile.youtubeIntroId}`}
              title="Intro video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="p-10 text-center">
            <p className="font-display text-3xl text-ink mb-2">
              No intro video yet
            </p>
            <p className="text-inkSoft">
              Add a YouTube video ID to{' '}
              <code className="font-mono text-sm">profile.youtubeIntroId</code>{' '}
              in <code className="font-mono text-sm">src/data/content.js</code>{' '}
              to enable this.
            </p>
          </div>
        )}
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 border-t border-ink/10 text-inkSoft hover:text-ink hover:bg-paperDim transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative pt-32 sm:pt-40 pb-20 dot-grid overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <p className="stamp text-2xl text-moss-dark -rotate-1 mb-2">
            {profile.kicker}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl leading-[1.05] text-ink">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-marigold-dark text-lg sm:text-xl">
            <RoleTicker roles={profile.roles} />
          </p>
          <p className="mt-6 text-inkSoft text-lg max-w-xl leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-ink text-cream px-5 py-3 font-medium hover:bg-marigold-dark transition-colors shadow-card"
            >
              Get in touch
            </a>
            <a
              href={profile.resumeUrl}
              download="Raj_Shrivas_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-ink px-5 py-3 font-medium text-ink hover:bg-paperDim transition-colors"
            >
              <Download size={18} />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-dashed border-moss px-5 py-3 font-medium text-moss-dark hover:bg-moss/10 transition-colors"
            >
              <Play size={18} />
              60-sec intro
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {profile.links.map((item) => {
              const Icon = linkIcons[item.icon] || Mail;
              const isExternal = item.href.startsWith('http');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  onClick={
                    item.internal
                      ? (e) => {
                          e.preventDefault();
                          document
                            .getElementById('contact')
                            ?.scrollIntoView({ behavior: 'smooth' });
                        }
                      : undefined
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-cream border border-ink/15 px-3.5 py-2 text-sm text-inkSoft hover:text-ink hover:border-ink/40 transition-colors"
                >
                  <Icon size={16} />
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="relative isolate mx-auto max-w-sm w-full">
          <svg
            className="absolute -inset-4 z-0 pointer-events-none text-marigold-light"
            viewBox="0 0 300 300"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M40 150 C 40 70, 110 30, 150 30 C 230 30, 270 80, 260 150 C 250 230, 190 270, 140 265 C 60 258, 40 210, 40 150 Z"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-cream shadow-lift bg-paperDim">
            {imgError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-inkSoft">
                <div className="w-20 h-20 rounded-full bg-marigold-light/40 flex items-center justify-center font-display text-3xl text-marigold-dark">
                  {profile.initials}
                </div>
              </div>
            ) : (
              <img
                src={profile.photo}
                alt={profile.name}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top"
              />
            )}
          </div>

          <div className="hidden sm:flex flex-col gap-3 absolute z-20 -left-16 top-6">
            {profile.metrics.slice(0, 2).map((metric, idx) => (
              <div
                key={metric.label}
                className={`bg-cream border-2 border-ink/10 rounded-2xl px-4 py-2.5 shadow-card ${
                  idx === 0 ? '-rotate-2.5' : 'rotate-1.5'
                }`}
              >
                <div className="font-display text-2xl text-marigold-dark leading-none">
                  {metric.value}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wide text-inkSoft mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden sm:flex flex-col gap-3 absolute z-20 -right-10 bottom-6">
            {profile.metrics.slice(2, 4).map((metric, idx) => (
              <div
                key={metric.label}
                className={`bg-cream border-2 border-ink/10 rounded-2xl px-4 py-2.5 shadow-card ${
                  idx === 0 ? 'rotate-2.5' : '-rotate-1.5'
                }`}
              >
                <div className="font-display text-2xl text-moss-dark leading-none">
                  {metric.value}
                </div>
                <div className="font-mono text-[11px] uppercase tracking-wide text-inkSoft mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="sm:hidden grid grid-cols-2 gap-3 mt-6">
            {profile.metrics.map((metric) => (
              <div
                key={metric.label}
                className="bg-cream border-2 border-ink/10 rounded-2xl px-4 py-3 shadow-card text-center"
              >
                <div className="font-display text-2xl text-marigold-dark leading-none">
                  {metric.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-wide text-inkSoft mt-1">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() =>
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }
        className="mx-auto mt-14 flex flex-col items-center gap-1 text-inkSoft hover:text-ink transition-colors"
        aria-label="Scroll to About section"
      >
        <span className="font-hand text-xl">scroll on</span>
        <ArrowDown className="animate-bounce" size={18} />
      </button>

      <IntroModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
