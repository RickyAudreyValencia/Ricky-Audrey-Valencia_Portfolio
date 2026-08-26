import { motion } from 'framer-motion';
import { useProjectFilter } from '../controllers/useProjectFilter';
import { Section } from './Section';
import { ProjectVisual } from './ProjectVisual';

export function Projects() {
  const { activeFilter, filters, setActiveFilter, visibleProjects } = useProjectFilter();

  return (
    <Section
      id="projects"
      eyebrow="Selected Projects"
      title="Project work with clear problems, stacks, and outcomes."
      description="Beberapa project yang pernah saya kerjakan, mulai dari sistem internal, website profil, sampai aplikasi mobile."
    >
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <motion.button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            whileTap={{ scale: 0.96 }}
            whileHover={{ y: -2 }}
            className={`shrink-0 rounded-lg border px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? 'border-sky-300/70 bg-sky-300/15 text-sky-100 light:bg-sky-50 light:text-sky-800'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100 light:border-slate-200 light:bg-white light:text-slate-600'
            }`}
          >
            {filter}
          </motion.button>
        ))}
      </div>
      <motion.div layout className="grid gap-6 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.article
            key={project.name}
            layout
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.45, delay: index * 0.04, layout: { duration: 0.35 } }}
            className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/[0.58] shadow-[0_22px_70px_rgba(2,6,23,0.22)] backdrop-blur transition hover:border-white/20 light:border-slate-200 light:bg-white"
          >
            <ProjectVisual image={'image' in project ? project.image : undefined} type={project.type} name={project.name} />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white light:text-slate-950">{project.name}</h3>
              {'period' in project && (
                <p className="mt-2 text-sm font-medium text-slate-400 light:text-slate-500">{project.period}</p>
              )}
              <p className="mt-3 leading-7 text-slate-300 light:text-slate-600">{project.description}</p>
              <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4 light:border-slate-200 light:bg-slate-50">
                <p className="text-sm font-semibold text-sky-200 light:text-sky-800">Problem solved</p>
                <p className="mt-2 text-sm leading-7 text-slate-300 light:text-slate-600">{project.problem}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-slate-300 light:border-slate-200 light:bg-slate-50 light:text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}
