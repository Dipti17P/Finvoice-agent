import { useEffect, useRef } from 'react'
import { AnimatePresence, motion as fm } from 'framer-motion'

export default function Modal({ open, onClose, title, children }) {
  const panelRef = useRef(null)
  const MotionDiv = fm.div

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <MotionDiv className="fixed inset-0 z-50">
          <MotionDiv
            className="absolute inset-0 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <MotionDiv
            role="dialog"
            aria-modal="true"
            aria-label={title}
            ref={panelRef}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative mx-auto mt-24 w-[92vw] max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-2xl"
          >
            {title && <h3 className="text-base font-semibold mb-2">{title}</h3>}
            <div>{children}</div>
          </MotionDiv>
        </MotionDiv>
      )}
    </AnimatePresence>
  )
}