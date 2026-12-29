import { motion } from "framer-motion";

export default function InfinityLoader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 0.9, duration: 0.45, ease: "easeOut" }}
      className="fixed inset-0 z-[200] bg-[#050510] flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="relative w-28 h-28 flex items-center justify-center">
        <span className="ring-spin absolute inset-0 rounded-full border-2 border-transparent border-t-[#00c8ff] border-r-[#7c3aed]" />
        <span className="ring-spin-reverse absolute inset-3 rounded-full border border-dashed border-[#a855f7]/60" />
        <span className="text-3xl font-display font-bold text-gradient-infinity">∞</span>
      </div>
      <p className="mt-5 text-[11px] font-mono uppercase tracking-[0.35em] text-[#00c8ff]/85">
        Expanding Domain
      </p>
    </motion.div>
  );
}
