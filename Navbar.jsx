import Alerts from './Alerts'
import ThemeToggle from './ThemeToggle'
import { Menu } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { motion as fm } from 'framer-motion'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  // auth removed: no logout action
  const MotionButton = fm.button
  const navigate = useNavigate()


  return (
    <header className="h-16 flex items-center justify-between px-4 md:px-6 border-b border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/60 backdrop-blur supports-[backdrop-filter]:bg-white/40 transition-colors">
      <div className="md:hidden flex items-center gap-2">
        <MotionButton
          whileTap={{ scale: 0.95 }}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className="inline-flex items-center justify-center rounded-md border border-zinc-200 dark:border-zinc-800 p-2"
        >
          <Menu size={18} />
        </MotionButton>
        <span className="font-semibold">FinVoice</span>
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Alerts />
        {/* Sign out removed */}
      </div>
    </header>
  )
}
