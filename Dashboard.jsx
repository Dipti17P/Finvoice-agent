import VoiceButton from '../components/VoiceButton'
import AdviceCard from '../components/AdviceCard'
import AdviceModal from '../components/AdviceModal'
import BackgroundFX from '../components/BackgroundFX'
import { useAppStore } from '../store/useAppStore'
import { AnimatePresence } from 'framer-motion'

export default function Dashboard() {
  const advice = useAppStore((s) => s.advice)
  const user = useAppStore((s) => s.user)
  const notifications = useAppStore((s) => s.notifications)

  return (
    <div className="relative space-y-6">
      <BackgroundFX />
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl md:text-3xl font-semibold">Hello, {user?.name || 'there'}</h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Your financial snapshot at a glance.</p>
      </header>

      <div className="flex items-center gap-4">
        <VoiceButton />
        <p className="text-sm text-zinc-600 dark:text-zinc-300">Ask about budgets, savings, or investments.</p>
      </div>

      <section id="insights" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {advice.items.map((item) => (
            <AdviceCard key={item.id} item={item} />
          ))}
        </AnimatePresence>
      </section>

      <section id="notifications" className="space-y-2">
        <h3 className="text-sm font-medium text-zinc-500">Notifications</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {notifications.map((n) => (
            <div key={n.id} className="transform-gpu [perspective:1000px]">
              <div className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 backdrop-blur p-3 shadow hover:shadow-lg transition-all">
                <p className="text-sm">{n.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AdviceModal />
    </div>
  )
}
