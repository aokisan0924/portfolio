"use client";

import { motion } from "framer-motion";

export default function StatusRing({
  className = "",
}: {
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.2 }}
      className={`inline-flex items-center gap-2.5 rounded-full border border-mint/40 bg-mint/5 px-4 py-1.5 ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span className="status-dot absolute inline-flex h-2 w-2 rounded-full bg-mint" />
        <motion.span
          animate={{ scale: [1, 2.4], opacity: [0.6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          className="absolute inline-flex h-2 w-2 rounded-full bg-mint"
        />
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
        System online · Open to work
      </span>
    </motion.div>
  );
}