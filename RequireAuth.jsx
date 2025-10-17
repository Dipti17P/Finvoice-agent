import { Navigate, useLocation } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'

export default function RequireAuth({ children }) {
  const isAuthenticated = useAppStore((s) => s.session.isAuthenticated)
  const location = useLocation()
    // Authentication removed: always allow access to children
  return children
}
