import { motion } from 'framer-motion';
import { techGroups } from '../models/portfolioModel';
import { Section } from './Section';

export function TechStack() {
  return (
    <Section
      id="skills"
      eyebrow="Tech Stack"
      title="Tools I use to build practical applications."
      description="Teknologi yang saya gunakan untuk mengerjakan interface, API, mobile app, dan pengelolaan data."
      className="py-16"
    >
      <div className="grid gap-5 lg:grid-cols-4">
        {techGroups.map((group, index) => (
          <motion.article
            key={group.category}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            whileHover={{ y: -6 }}
            className="rounded-xl border border-white/10 bg-slate-900/[0.52] p-5 transition hover:border-white/18 light:border-slate-200 light:bg-white"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky-400 text-slate-950">
                <group.icon size={20} />
              </span>
              <h3 className="font-semibold text-white light:text-slate-950">{group.category}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -2, scale: 1.02 }}
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2 text-sm text-slate-200 light:border-slate-200 light:bg-slate-50 light:text-slate-700"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
