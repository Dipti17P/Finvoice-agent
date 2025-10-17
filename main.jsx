import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import History from './pages/History.jsx'
import Help from './pages/Help.jsx'

import ThemeBootstrapper from './components/ThemeBootstrapper.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import AuthBootstrapper from './components/AuthBootstrapper.jsx'

const router = createBrowserRouter([
  // Sign-in / Sign-up removed
  {
    path: '/',
    element: (
      <RequireAuth>
        <App />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'profile', element: <Profile /> },
      { path: 'history', element: <History /> },
      { path: 'help', element: <Help /> },
    ],
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeBootstrapper />
    <AuthBootstrapper />
    <RouterProvider router={router} />
  </StrictMode>,
)
