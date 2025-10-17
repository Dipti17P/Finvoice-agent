import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { motion as fm, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { useAppStore } from '../store/useAppStore'

export default function AdviceCard({ item }) {
  const openAdvice = useAppStore((s) => s.openAdvice)
  // Tilt interaction
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 })
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 })

  const onPointerMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const onActivate = () => openAdvice(item)

  const MotionDiv = fm.div

  return (
    <MotionDiv
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onLeave}
      className="[perspective:1200px]"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <MotionDiv
        role="button"
        tabIndex={0}
        onClick={onActivate}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onActivate()}
        aria-label={`Open advice: ${item.title}`}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        whileHover={{ translateZ: 8 }}
        whileTap={{ translateZ: 2, rotateX: 0, rotateY: 0 }}
        className="transform-gpu will-change-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
      >
        <Card className="shadow-lg hover:shadow-2xl transition-shadow duration-300 [backface-visibility:hidden]">
          <CardHeader>
            <CardTitle>{item.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">{item.message}</p>
            <p className="mt-3 text-xs text-zinc-400">{new Date(item.timestamp).toLocaleString()}</p>
          </CardContent>
        </Card>
      </MotionDiv>
    </MotionDiv>
  )
}
