import { motion } from 'framer-motion';
import { interests } from '../models/portfolioModel';
import { Section } from './Section';

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title="Information Technology student with a product-minded engineering approach."
      description="Saya fokus membangun aplikasi yang bukan hanya berjalan, tetapi juga mudah dirawat, nyaman digunakan, dan siap berkembang."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {interests.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            whileHover={{ y: -6 }}
            className="rounded-xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur transition hover:border-white/18 light:border-slate-200 light:bg-white"
          >
            <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-sky-400/10 text-sky-300 light:bg-sky-50 light:text-sky-700">
              <item.icon size={23} />
            </div>
            <h3 className="text-lg font-semibold text-white light:text-slate-950">{item.title}</h3>
            <p className="mt-3 leading-7 text-slate-400 light:text-slate-600">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
