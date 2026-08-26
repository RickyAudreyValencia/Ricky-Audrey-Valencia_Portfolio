import { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useThemeMode } from '../controllers/useThemeMode';
import { navItems, profile } from '../models/portfolioModel';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lightMode, toggleTheme } = useThemeMode();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/86 px-4 backdrop-blur-xl light:border-slate-200 light:bg-white/88 sm:px-6 lg:px-8">
      <nav className="mx-auto grid h-[72px] max-w-6xl grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[minmax(260px,0.9fr)_auto_minmax(80px,0.35fr)]">
        <a href="#" className="group flex min-w-0 items-center gap-3" aria-label="Back to home">
          <motion.span
            whileHover={{ y: -2, scale: 1.03 }}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-sky-400 text-sm font-bold text-slate-950 shadow-glow"
          >
            RAV
          </motion.span>
          <span className="hidden truncate text-sm font-semibold text-white light:text-slate-950 sm:block">
            {profile.name}
          </span>
        </a>
        <div className="hidden items-center gap-1 justify-self-end rounded-xl border border-white/10 bg-white/[0.035] p-1 light:border-slate-200 light:bg-slate-50 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.06] hover:text-sky-300 light:text-slate-600 light:hover:bg-white light:hover:text-sky-700 lg:px-4"
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-sky-300/60 hover:text-sky-300 light:border-slate-200 light:bg-white light:text-slate-700"
            aria-label="Toggle dark mode"
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-200 md:hidden light:border-slate-200 light:bg-white light:text-slate-700"
            aria-label="Open navigation menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="mx-auto max-w-6xl pb-4 md:hidden">
          <div className="grid gap-2 rounded-xl border border-white/10 bg-slate-900/95 p-3 light:border-slate-200 light:bg-white">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-200 transition hover:bg-sky-400/10 light:text-slate-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
