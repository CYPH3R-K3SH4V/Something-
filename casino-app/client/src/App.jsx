import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Slots from './pages/Slots.jsx'
import Roulette from './pages/Roulette.jsx'
import Wallet from './pages/Wallet.jsx'
import Admin from './pages/Admin.jsx'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AdminRoute({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'admin') return <Navigate to="/" replace />
  return children
}

function Layout({ children }) {
  const { user, logout } = useAuth()
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-b border-cyan-500/20">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-cyan-500 animate-pulse" />
            <span className="font-extrabold tracking-wide text-cyan-400 neon-text">NeonBet</span>
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link className="hover:text-cyan-300" to="/slots">Slots</Link>
            <Link className="hover:text-cyan-300" to="/roulette">Roulette</Link>
            {user && <Link className="hover:text-cyan-300" to="/wallet">Wallet</Link>}
            {user?.role === 'admin' && <Link className="hover:text-cyan-300" to="/admin">Admin</Link>}
            {!user ? (
              <div className="flex items-center gap-2">
                <Link to="/signup" className="btn-primary">Join Now</Link>
                <Link to="/login" className="btn-secondary">Login</Link>
              </div>
            ) : (
              <button onClick={logout} className="btn-secondary">Logout</button>
            )}
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-4">
        {children}
      </main>
      <footer className="border-t border-neutral-800 text-xs text-neutral-400 py-4 text-center">© {new Date().getFullYear()} NeonBet. Demo only.</footer>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/slots" element={<ProtectedRoute><Slots /></ProtectedRoute>} />
            <Route path="/roulette" element={<ProtectedRoute><Roulette /></ProtectedRoute>} />
            <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
            <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AuthProvider>
  )
}
