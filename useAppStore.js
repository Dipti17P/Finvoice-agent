import { create } from 'zustand'

const initialAdvice = [
  { id: 'a1', title: 'Budget Overview', message: 'You spent 12% less this week vs last.', timestamp: Date.now() - 1000 * 60 * 60 },
  { id: 'a2', title: 'Investment Note', message: 'Diversify with low-cost index funds for long-term growth.', timestamp: Date.now() - 1000 * 60 * 120 },
  { id: 'a3', title: 'Savings Reminder', message: 'Automate a $100 weekly transfer to your high-yield savings.', timestamp: Date.now() - 1000 * 60 * 240 },
]

// Authentication removed: no persisted auth

export const useAppStore = create((set) => ({
  user: null,
  session: { isAuthenticated: false, token: null },
  voice: { isListening: false },
  advice: { items: initialAdvice },
  history: initialAdvice,
  notifications: [
    { id: 'n1', text: 'Budget updated' },
    { id: 'n2', text: 'New savings suggestion available' },
  ],
  ui: { sidebarOpen: false, modalOpen: false, selectedAdvice: null },

  // Auth removed: no auth actions

  toggleListening: () => set((s) => ({ voice: { ...s.voice, isListening: !s.voice.isListening } })),
  addAdvice: (item) => set((s) => ({ advice: { items: [item, ...s.advice.items] }, history: [item, ...s.history] })),
  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  clearNotifications: () => set({ notifications: [] }),

  // UI actions
  toggleSidebar: () => set((s) => ({ ui: { ...s.ui, sidebarOpen: !s.ui.sidebarOpen } })),
  openAdvice: (item) => set((s) => ({ ui: { ...s.ui, modalOpen: true, selectedAdvice: item } })),
  closeAdvice: () => set((s) => ({ ui: { ...s.ui, modalOpen: false, selectedAdvice: null } })),
}))
