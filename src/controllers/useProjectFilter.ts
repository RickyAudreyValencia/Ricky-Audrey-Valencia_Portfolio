import { useMemo, useState } from 'react';
import { projects } from '../models/portfolioModel';

export function useProjectFilter() {
  const filters = useMemo(() => {
    const tech = new Set(projects.flatMap((project) => project.tech));
    return ['All', ...Array.from(tech).sort()];
  }, []);

  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'All'
        ? projects
        : projects.filter((project) => project.tech.includes(activeFilter)),
    [activeFilter],
  );

  return {
    activeFilter,
    filters,
    setActiveFilter,
    visibleProjects,
  };
}
