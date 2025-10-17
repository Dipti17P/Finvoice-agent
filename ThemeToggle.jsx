import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const nowDark = !root.classList.contains('dark')
    root.classList.toggle('dark', nowDark)
    localStorage.setItem('theme', nowDark ? 'dark' : 'light')
  }

  const isDark = () => document.documentElement.classList.contains('dark')

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      onClick={toggle}
      className="inline-flex items-center gap-2 rounded-md border border-zinc-200 dark:border-zinc-800 px-3 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
    >
      {isDark() ? <Sun size={16} /> : <Moon size={16} />}
      <span className="hidden sm:inline text-sm">Theme</span>
    </button>
  )
}