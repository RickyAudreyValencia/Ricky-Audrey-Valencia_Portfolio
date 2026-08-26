import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { HomeView } from './views/HomeView';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white transition-colors duration-500 selection:bg-sky-400 selection:text-slate-950 light:bg-zinc-50 light:text-slate-950">
      <AnimatePresence>{isLoading && <Loader />}</AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden"
      >
        <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(148,163,184,0.026)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.026)_1px,transparent_1px)] bg-[length:96px_96px] light:bg-[linear-gradient(rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.035)_1px,transparent_1px)]" />
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_12%,rgba(56,189,248,0.14),transparent_34%),radial-gradient(circle_at_18%_86%,rgba(16,185,129,0.08),transparent_30%),linear-gradient(180deg,rgba(2,6,23,0)_0%,rgba(2,6,23,0.72)_100%)] light:bg-[radial-gradient(circle_at_78%_14%,rgba(56,189,248,0.12),transparent_34%),radial-gradient(circle_at_16%_78%,rgba(14,165,233,0.06),transparent_30%),linear-gradient(180deg,rgba(250,250,250,0.1)_0%,rgba(250,250,250,0.98)_100%)]" />
        <ScrollProgress />
        <Navbar />
        <HomeView />
        <Footer />
      </motion.div>
    </div>
  );
}

export default App;
