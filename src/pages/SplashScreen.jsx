import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext";

/**
 * SplashScreen Component
 * Minimalist editorial stage curtain aligned with H5-Revolution's Gold & Obsidian brand identity.
 */
const SplashScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const { isDark } = useTheme();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(100, prev + 8);
      });
    }, 65);

    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 1150);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: -12,
        transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
      }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center select-none px-6 ${
        isDark ? "bg-[#0B0B10] text-zinc-100" : "bg-[#FAF8F3] text-zinc-900"
      }`}
    >
      {/* Top hairline gold accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-amber-500 to-rose-600" />

      <div className="w-full max-w-xs flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mb-8"
        >
          <img
            src={isDark ? "/images/h5-logo-dark.png" : "/images/h5-logo-transparent.png"}
            alt="H5-Revolution Official Idol Group"
            className="h-20 sm:h-24 w-auto object-contain mx-auto"
          />
        </motion.div>

        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-400">
            <span>OFFICIAL STAGE PORTAL</span>
            <span className="font-bold text-zinc-900 dark:text-amber-400">{progress}%</span>
          </div>

          <div className="w-full h-1 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-8 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          Skip Intro →
        </button>
      </div>
    </motion.div>
  );
};

export default SplashScreen;
