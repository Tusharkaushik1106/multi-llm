"use client";
import { motion } from "framer-motion";

export function BackgroundBeams() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-32 left-1/4 h-[60rem] w-[60rem] rounded-full bg-gradient-to-tr from-white/5 to-white/0 blur-3xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute -bottom-40 right-1/4 h-[50rem] w-[50rem] rounded-full bg-gradient-to-tr from-white/4 to-white/0 blur-3xl"
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
