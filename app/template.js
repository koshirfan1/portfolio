'use client';
import { MotionConfig } from 'framer-motion';

// Page ko opacity 0 se shuru nahi karte, warna JavaScript load hone tak screen khali rehti hai.
export default function Template({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
