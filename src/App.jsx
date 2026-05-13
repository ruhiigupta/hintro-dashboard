import { useState } from 'react'
import { UserProvider } from './context/UserContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import FeedbackModal from './components/FeedbackModal'

function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Desktop sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:left-0 md:block">
        <Sidebar onFeedbackClick={() => setFeedbackOpen(true)} />
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />

          <div className="relative h-full w-[260px] bg-white">
            <Sidebar
              isMobile
              onClose={() => setMobileOpen(false)}
              onFeedbackClick={() => {
                setMobileOpen(false)
                setFeedbackOpen(true)
              }}
            />
          </div>
        </div>
      )}

      {/* Main dashboard */}
      <main className="md:ml-[260px] min-h-screen">
        <Dashboard onMobileMenuOpen={() => setMobileOpen(true)} />
      </main>

      {/* Feedback modal */}
      {feedbackOpen && (
        <FeedbackModal onClose={() => setFeedbackOpen(false)} />
      )}
    </div>
  )
}

export default function App() {
  return (
    <UserProvider>
      <AppShell />
    </UserProvider>
  )
}