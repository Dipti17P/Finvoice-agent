import { Bell } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { useState } from 'react'
import { AnimatePresence, motion as fm } from 'framer-motion'

function NotificationCard({ n }) {
  const MotionDiv = fm.div
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 shadow-sm hover:shadow-md transition-shadow"
    >
      <p className="text-sm">{n.text}</p>
    </MotionDiv>
  )
}

export default function Alerts() {
  const notifications = useAppStore((s) => s.notifications)
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="relative rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        aria-label="Alerts and notifications"
      >
        <Bell size={18} />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-semibold text-white px-1">
            {notifications.length}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <fm.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute right-0 mt-2 w-64 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3 shadow-xl"
          >
            <div className="grid gap-2">
              {notifications.length === 0 && (
                <div className="text-sm text-zinc-500">No notifications</div>
              )}
              {notifications.map((n) => (
                <NotificationCard key={n.id} n={n} />
              ))}
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  )
}
