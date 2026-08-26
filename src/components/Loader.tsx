import { motion } from 'framer-motion';

export function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed inset-0 z-50 grid place-items-center overflow-hidden bg-slate-950 px-5"
    >
      <div className="w-full max-w-md">
        <div className="mb-5 flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] text-slate-500">
          <span>RAV / portfolio</span>
          <span className="text-sky-300">v1.0.0</span>
        </div>
        <div className="overflow-hidden rounded-2xl border border-sky-300/20 bg-slate-900/80 shadow-[0_0_80px_rgba(14,165,233,0.12)] backdrop-blur-xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-xs text-slate-500">build.log</span>
          </div>
          <div className="space-y-3 px-5 py-6 font-mono text-sm">
            <p className="text-slate-400"><span className="text-emerald-300">$</span> npm run build</p>
            <motion.p
              animate={{ opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="text-sky-200"
            >
              <span className="text-sky-400">&gt;</span> compiling interface modules...
            </motion.p>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                initial={{ width: '8%' }}
                animate={{ width: '92%' }}
                transition={{ duration: 1.05, ease: 'easeInOut' }}
                className="h-full rounded-full bg-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.8)]"
              />
            </div>
            <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
              <span>rendering sections</span>
              <motion.span
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-sky-300">●</span> <span className="text-sky-300">●</span> <span className="text-sky-300">●</span>
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
