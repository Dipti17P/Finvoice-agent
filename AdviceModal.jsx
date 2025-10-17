import Modal from './Modal'
import { useAppStore } from '../store/useAppStore'

export default function AdviceModal() {
  const open = useAppStore((s) => s.ui.modalOpen)
  const item = useAppStore((s) => s.ui.selectedAdvice)
  const close = useAppStore((s) => s.closeAdvice)

  return (
    <Modal open={open} onClose={close} title={item?.title ?? 'Advice'}>
      {item ? (
        <div className="space-y-3">
          <p className="text-sm text-zinc-600 dark:text-zinc-300">{item.message}</p>
          <div className="text-xs text-zinc-400">{new Date(item.timestamp).toLocaleString()}</div>
        </div>
      ) : null}
    </Modal>
  )
}