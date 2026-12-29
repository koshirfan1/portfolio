'use client';
import { motion, MotionConfig } from 'framer-motion';

export default function Template({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }}>{children}</motion.div>
    </MotionConfig>
  );
}
