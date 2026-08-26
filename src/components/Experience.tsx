import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { experiences } from '../models/portfolioModel';
import { Section } from './Section';

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Practical learning through internship and developer communities."
      description="Pengalaman belajar dan berkontribusi lewat internship, komunitas, dan project teknis."
      className="py-16"
    >
      <div className="relative">
        <div className="absolute left-5 top-0 hidden h-full w-px bg-white/10 light:bg-slate-200 md:block" />
        <div className="space-y-5">
          {experiences.map((item, index) => (
            <motion.article
              key={`${item.role}-${item.company}`}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ x: 4 }}
              className="relative rounded-xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur light:border-slate-200 light:bg-white md:ml-14"
            >
              <span className="absolute -left-[2.75rem] top-7 hidden h-4 w-4 rounded-full border-4 border-slate-950 bg-sky-400 shadow-glow light:border-zinc-50 md:block" />
              <div className="flex flex-col justify-between gap-3 md:flex-row">
                <div>
                  <h3 className="text-lg font-semibold text-white light:text-slate-950">{item.role}</h3>
                  <p className="mt-1 text-sm text-sky-200 light:text-sky-700">
                    {item.company} · {item.type}
                  </p>
                </div>
                <div className="text-sm text-slate-400 light:text-slate-600 md:text-right">
                  <p>{item.period}</p>
                  <p>{item.location}</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {item.tasks.map((task) => (
                  <div key={task} className="flex gap-3 text-sm leading-6 text-slate-300 light:text-slate-600">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-sky-300 light:text-sky-700" />
                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
