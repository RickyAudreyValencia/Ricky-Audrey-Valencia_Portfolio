import { motion, useScroll } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-50 h-[2px] origin-left bg-sky-300"
      style={{ scaleX: scrollYProgress, width: '100%' }}
    />
  );
}
