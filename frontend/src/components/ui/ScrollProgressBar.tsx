import { motion, useScroll } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#4ADE80] shadow-[0_0_10px_rgba(74,222,128,0.8)] z-[100] origin-left"
    />
  );
}
