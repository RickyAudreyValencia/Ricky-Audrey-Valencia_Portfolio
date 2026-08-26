import { ArrowDown, Database, Download, Layers3, Server, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { profile, socials } from '../models/portfolioModel';

const stats = [
  { value: 'React', label: 'Frontend' },
  { value: 'FastAPI', label: 'Backend' },
  { value: 'Flutter', label: 'Mobile' },
];

const capabilities = [
  {
    title: 'Interface',
    description: 'Clean React UI with reusable components.',
    icon: Layers3,
  },
  {
    title: 'API',
    description: 'REST backend flows and data contracts.',
    icon: Server,
  },
  {
    title: 'Mobile',
    description: 'Flutter app screens and booking flows.',
    icon: Smartphone,
  },
  {
    title: 'Database',
    description: 'Structured data with Supabase or Firebase.',
    icon: Database,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const [photoError, setPhotoError] = useState(false);
  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((name) => name[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <section className="px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:min-h-[680px] lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.09, delayChildren: 1.18 }}
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.62, ease: 'easeOut' }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-slate-300 light:border-slate-200 light:bg-white light:text-slate-600"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Open to internship opportunities
          </motion.div>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.62, ease: 'easeOut' }}
            className="mb-4 text-lg text-sky-200 light:text-sky-700"
          >
            Information Technology Student
          </motion.p>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.68, ease: 'easeOut' }}
            className="max-w-4xl text-4xl font-semibold leading-tight text-white light:text-slate-950 sm:text-6xl lg:text-7xl"
          >
            Web & Mobile Application Builder
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.62, ease: 'easeOut' }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 light:text-slate-600"
          >
            {profile.intro}
          </motion.p>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.62, ease: 'easeOut' }}
            className="mt-4 max-w-2xl text-base leading-8 text-slate-400 light:text-slate-500"
          >
            {profile.headline}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_16px_42px_rgba(14,165,233,0.22)] transition hover:-translate-y-0.5 hover:bg-sky-300"
            >
              View Projects <ArrowDown size={17} />
            </a>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-slate-500 light:border-slate-200 light:bg-white light:text-slate-900"
            >
              Download Resume <Download size={17} />
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="mt-7 flex items-center gap-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:-translate-y-0.5 hover:border-slate-500 hover:text-white light:border-slate-200 light:bg-white light:text-slate-700 light:hover:text-slate-950"
              >
                <item.icon size={19} />
              </a>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="flex gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-4 light:border-slate-200 light:bg-white"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sky-400/10 text-sky-300 light:bg-sky-50 light:text-sky-700">
                  <item.icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white light:text-slate-950">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400 light:text-slate-600">
                    {item.description}
                  </span>
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut', delay: 1.35 }}
          className="relative mx-auto w-full max-w-[420px] sm:max-w-[520px] lg:mr-0"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 p-3 shadow-[0_28px_90px_rgba(2,6,23,0.35)] backdrop-blur-xl light:border-slate-200 light:bg-white/90"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-slate-950">
              {!photoError ? (
                <img
                  src={profile.photo}
                  alt={`${profile.name} profile photo`}
                  className="h-full w-full object-cover object-[center_18%]"
                  onError={() => setPhotoError(true)}
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-5xl font-semibold text-slate-200 light:text-slate-700">
                  {initials}
                </div>
              )}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,23,0)_48%,rgba(2,6,23,0.86)_100%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-sm text-slate-300">Ricky Audrey Valencia</p>
                <p className="mt-1 text-2xl font-semibold text-white">{profile.role}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="mx-4 mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 shadow-soft backdrop-blur-xl light:border-slate-200 light:bg-slate-200 sm:mx-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -2 }}
                className="bg-slate-950/86 p-4 text-center light:bg-white"
              >
                <div className="text-sm font-semibold text-white light:text-slate-950">{stat.value}</div>
                <div className="mt-1 text-[11px] text-slate-400 light:text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
