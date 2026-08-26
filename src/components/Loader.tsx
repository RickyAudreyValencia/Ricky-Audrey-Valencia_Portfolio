import { motion } from 'framer-motion';

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950"
    >
      <div className="flex flex-col items-center gap-5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
          className="h-14 w-14 rounded-full border border-slate-700 border-t-sky-400"
        />
        <div className="font-mono text-sm uppercase tracking-[0.35em] text-sky-200">Building UI</div>
      </div>
    </motion.div>
  );
}
