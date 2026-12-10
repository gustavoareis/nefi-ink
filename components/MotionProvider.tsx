'use client'

import { MotionConfig } from 'framer-motion'

/* Respeita a preferência do sistema por menos movimento. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
