import { motion as fm } from 'framer-motion'

export default function BackgroundFX() {
  const blob = {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 0.6, scale: 1 },
    transition: { duration: 2, ease: 'easeOut' },
  }
  const MotionDiv = fm.div
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
      <MotionDiv {...blob} className="absolute -top-24 -left-24 h-80 w-80 rounded-full blur-3xl bg-gradient-to-tr from-blue-500/40 to-cyan-400/40" />
      <MotionDiv {...blob} className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl bg-gradient-to-tr from-fuchsia-500/30 to-purple-400/30" />
    </div>
  )
}
