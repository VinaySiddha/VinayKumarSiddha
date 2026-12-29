"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function BlueprintHud() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-10 right-4 top-20 z-30 hidden w-px bg-hairline/70 lg:block"
    >
      <motion.div
        style={{ scaleY, transformOrigin: "50% 0%" }}
        className="h-full w-full bg-accent"
      />
    </div>
  );
}
