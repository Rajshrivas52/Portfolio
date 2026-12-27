import { profile } from '../data/content';

export function Footer() {
  return (
    <footer className="border-t border-ink/10 py-8 px-4">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-inkSoft">
        <p>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <p className="font-mono text-xs">always learning · always building</p>
      </div>
    </footer>
  );
}
