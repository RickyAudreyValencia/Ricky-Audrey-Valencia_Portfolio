import { profile } from '../models/portfolioModel';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-8 text-center text-sm text-slate-500 light:border-slate-200 light:text-slate-500">
      <p>© 2026 {profile.name}. Built with React, TypeScript, Tailwind CSS, and Framer Motion.</p>
    </footer>
  );
}
