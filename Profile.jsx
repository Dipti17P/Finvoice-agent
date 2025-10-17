import { useAppStore } from '../store/useAppStore'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import Tilt3D from '../components/ui/Tilt3D'

export default function Profile() {
  const user = useAppStore((s) => s.user)

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="text-xl font-semibold">Profile</h2>

      <Tilt3D>
        <Card className="overflow-hidden shadow-lg">
          <CardHeader className="relative bg-gradient-to-r from-blue-500/15 via-cyan-400/10 to-transparent">
            <CardTitle className="flex items-center gap-3">
              <span
                aria-hidden
                style={{ transform: 'translateZ(24px)' }}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white font-semibold [backface-visibility:hidden]"
              >
                {user?.name?.[0] ?? 'U'}
              </span>
              <span className="[backface-visibility:hidden]">{user.name}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <div className="[backface-visibility:hidden]"><span className="text-sm text-zinc-500">Name:</span> <span className="font-medium">{user.name}</span></div>
            <div className="[backface-visibility:hidden]"><span className="text-sm text-zinc-500">Email:</span> <span className="font-medium">{user.email}</span></div>
          </CardContent>
        </Card>
      </Tilt3D>

      <Tilt3D hoverZ={12}>
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 [backface-visibility:hidden]">
              Future: manage notification preferences, budgets, and linked accounts.
            </p>
          </CardContent>
        </Card>
      </Tilt3D>
    </div>
  )
}
