import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion as fm } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

function App() {
  const location = useLocation()
  const MotionDiv = fm.div

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="p-4 md:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <MotionDiv
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Outlet />
              </MotionDiv>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
