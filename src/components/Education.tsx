import { motion } from 'framer-motion';
import { education } from '../models/portfolioModel';
import { Section } from './Section';

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic background."
      description="Riwayat pendidikan formal yang mendukung perjalanan saya di bidang teknologi informasi."
      className="py-16"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <motion.article
            key={item.school}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.42, delay: index * 0.06 }}
            className="flex gap-4 rounded-xl border border-white/10 bg-slate-900/45 p-5 light:border-slate-200 light:bg-white"
          >
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-sky-300 light:bg-sky-50 light:text-sky-700">
              <item.icon size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-white light:text-slate-950">{item.school}</h3>
              <p className="mt-1 text-sm text-slate-400 light:text-slate-600">{item.major}</p>
              <p className="mt-1 text-xs text-slate-500">{item.period}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
