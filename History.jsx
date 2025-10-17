import AdviceCard from '../components/AdviceCard'
import { useAppStore } from '../store/useAppStore'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import Tilt3D from '../components/ui/Tilt3D'

export default function History() {
  const history = useAppStore((s) => s.history)

  return (
    <div className="space-y-5">
      <Tilt3D hoverZ={12}>
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Conversation History</span>
              <span className="text-sm font-normal text-zinc-500 [backface-visibility:hidden]">{history.length} items</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 [backface-visibility:hidden]">Tap a card to view full advice.</p>
          </CardContent>
        </Card>
      </Tilt3D>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [perspective:1200px]">
        {history.map((item) => (
          <AdviceCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
