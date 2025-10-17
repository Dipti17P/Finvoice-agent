import { useId, useState } from 'react'
import { AnimatePresence, motion as fm } from 'framer-motion'

export default function Tooltip({ label, children }) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const MotionDiv = fm.div

  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {children}
      <AnimatePresence>
        {open && (
          <MotionDiv
            role="tooltip"
            id={id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 -translate-x-1/2 -top-8 text-xs rounded-md bg-zinc-800 text-white px-2 py-1 shadow"
          >
            {label}
          </MotionDiv>
        )}
      </AnimatePresence>
    </span>
  )
}
