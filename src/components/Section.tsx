import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SectionProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, eyebrow, title, description, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 px-5 py-20 sm:px-6 lg:px-8 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 max-w-3xl"
        >
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-sky-300 light:text-sky-700">
              {eyebrow}
            </p>
          )}
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-white light:text-slate-950 sm:text-4xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-base leading-8 text-slate-300 light:text-slate-600">
              {description}
            </p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
