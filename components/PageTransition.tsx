"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">

      {/* BLACK CURTAIN */}
      <motion.div
        key={pathname + "-overlay"}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{
          duration: 1,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="fixed top-0 left-0 w-full h-full bg-black origin-top z-[99999]"
      />

      {/* PAGE */}
      <motion.div
        key={pathname}
        initial={{
          opacity: 0,
          scale: 0.98,
          filter: "blur(10px)",
        }}
        animate={{
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
        }}
        exit={{
          opacity: 0,
          scale: 1.02,
          filter: "blur(10px)",
        }}
        transition={{
          duration: 0.8,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        {children}
      </motion.div>

    </AnimatePresence>
  );
}