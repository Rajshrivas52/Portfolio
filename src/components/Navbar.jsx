import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <nav className="flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] rounded-2xl border border-ink/10 bg-cream/90 backdrop-blur px-4 sm:px-6 py-2.5 shadow-card transition-all">
          <button
            type="button"
            onClick={() => scrollTo('hero')}
            className="lg:justify-self-start font-display italic text-2xl text-ink hover:text-marigold-dark transition-colors"
          >
            {profile.monogram}
          </button>

          <ul className="hidden lg:flex items-center justify-center gap-1 font-body text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="px-3 py-2 rounded-lg text-inkSoft hover:text-ink hover:bg-paperDim transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="lg:hidden">
            <button
              type="button"
              className="p-2 rounded-lg hover:bg-paperDim text-ink transition-colors"
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
          <div className="hidden lg:block" aria-hidden="true" />
        </nav>

        {open && (
          <div className="lg:hidden mt-2 rounded-2xl border border-ink/10 bg-cream shadow-card p-3 grid grid-cols-2 gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="text-left px-3 py-2.5 rounded-lg text-inkSoft hover:text-ink hover:bg-paperDim transition-colors text-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
