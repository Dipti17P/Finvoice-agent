import { NavLink, useNavigate } from 'react-router-dom'
import { Home, User, History as HistoryIcon, HelpCircle, X } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { useAppStore } from '../store/useAppStore'
import { AnimatePresence, motion as fm } from 'framer-motion'

const nav = [
  { to: '/', label: 'Dashboard', icon: <Home size={18} /> },
  { to: '/profile', label: 'Profile', icon: <User size={18} /> },
  { to: '/history', label: 'History', icon: <HistoryIcon size={18} /> },
  { to: '/help', label: 'Help', icon: <HelpCircle size={18} /> },
]

export default function Sidebar() {
  const sidebarOpen = useAppStore((s) => s.ui.sidebarOpen)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  // auth removed: no logout action
  const MotionDiv = fm.div
  const MotionAside = fm.aside
  const navigate = useNavigate()

  // auth removed: no sign out handler

  return (
    <>
      {/* Desktop */}
      <aside className="hidden md:block w-64 shrink-0 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
        <div className="h-16 flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800">
          <span className="font-semibold">FinVoice</span>
        </div>
        <nav className="p-3 space-y-1">
          {nav.map(({ to, label, icon }) => (
            <div className="transform-gpu will-change-transform" key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:translate-x-0.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${isActive ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`}
              >
                {icon}
                {label}
              </NavLink>
            </div>
          ))}
        </nav>
        <div className="mt-auto p-3 flex items-center justify-between gap-2">
          <ThemeToggle />
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <MotionDiv className="md:hidden fixed inset-0 z-40">
            <MotionDiv
              className="absolute inset-0 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleSidebar}
            />
            <MotionAside
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 250, damping: 24 }}
              className="relative h-full w-72 bg-zinc-50 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-3"
            >
              <div className="h-12 flex items-center justify-between px-1">
                <span className="font-semibold">FinVoice</span>
                <button aria-label="Close sidebar" onClick={toggleSidebar} className="rounded-md p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800">
                  <X size={18} />
                </button>
              </div>
              <nav className="mt-2 space-y-1">
                {nav.map(({ to, label, icon }) => (
                  <NavLink key={to} to={to} onClick={toggleSidebar} className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 ${isActive ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`
                  }>
                    {icon}
                    {label}
                  </NavLink>
                ))}
              </nav>
              <div className="mt-4 flex items-center justify-between gap-2">
                <ThemeToggle />
              </div>
              </MotionAside>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  )
}
