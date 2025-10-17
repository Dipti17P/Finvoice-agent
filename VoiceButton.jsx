import { Mic, Square } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { cn } from './ui/utils'
import { motion as fm } from 'framer-motion'

export default function VoiceButton() {
  const isListening = useAppStore((s) => s.voice.isListening)
  const toggle = useAppStore((s) => s.toggleListening)

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle()
    }
  }

  const listeningAnim = isListening
    ? { scale: [1, 1.08, 1], boxShadow: [
        '0 10px 20px -10px rgba(220,38,38,0.0), 0 0 0 0 rgba(220,38,38,0.0)',
        '0 10px 20px -10px rgba(220,38,38,0.25), 0 0 0 12px rgba(220,38,38,0.15)',
        '0 10px 20px -10px rgba(220,38,38,0.0), 0 0 0 0 rgba(220,38,38,0.0)'
      ] }
    : { scale: 1, boxShadow: '0 8px 20px -10px rgba(0,0,0,0.25)' }

  const MotionButton = fm.button

  return (
    <MotionButton
      type="button"
      aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
      aria-pressed={isListening}
      onClick={toggle}
      onKeyDown={onKeyDown}
      initial={false}
      animate={listeningAnim}
      transition={{ duration: 1.2, repeat: isListening ? Infinity : 0, ease: 'easeInOut' }}
      whileHover={{ translateZ: 6, y: -1 }}
      whileTap={{ translateZ: 2, y: 0, scale: 0.98 }}
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transform-gpu will-change-transform [perspective:1000px] shadow',
        isListening
          ? 'bg-red-600 text-white border-red-700 hover:bg-red-700'
          : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800'
      )}
    >
      {isListening ? <Square size={16} /> : <Mic size={16} />}
      {isListening ? 'Stop' : 'Speak'}
    </MotionButton>
  )
}
