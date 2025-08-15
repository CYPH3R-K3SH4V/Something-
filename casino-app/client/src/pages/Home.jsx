import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { motion } from 'framer-motion'

export default function Home() {
  const { user } = useAuth()
  const featured = [
    { title: 'Live Roulette', to: '/roulette' },
    { title: 'Neon Slots', to: '/slots' },
    { title: 'Blackjack (coming soon)', to: '/' },
    { title: 'Live Dealers', to: '/roulette' },
  ]

  return (
    <div className="space-y-6">
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-cyan-300 neon-text">Welcome to NeonBet</h1>
          <p className="text-sm text-neutral-400">Play slots and roulette. Fast, mobile-first, and just for demo.</p>
        </div>
        {user && (
          <div className="text-right">
            <div className="text-xs text-neutral-400">Balance</div>
            <div className="text-xl font-bold text-cyan-300">${user.balance?.toFixed(2) || '0.00'}</div>
          </div>
        )}
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {featured.map((g, idx) => (
          <motion.div key={g.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="neon-card rounded-xl p-4">
            <div className="h-24 rounded-md bg-gradient-to-br from-cyan-500/30 to-fuchsia-500/20 mb-3" />
            <div className="font-semibold mb-2">{g.title}</div>
            <Link to={g.to} className="btn-primary inline-block text-sm">Play</Link>
          </motion.div>
        ))}
      </section>

      <section>
        <h2 className="font-semibold mb-3">Categories</h2>
        <div className="flex gap-2 overflow-x-auto">
          {['Slots','Roulette','Blackjack','Live Dealers'].map((c) => (
            <span key={c} className="px-3 py-2 rounded-full border border-cyan-500/30 bg-neutral-900/60 text-xs">{c}</span>
          ))}
        </div>
      </section>

      {!user && (
        <div className="flex gap-3">
          <Link to="/signup" className="btn-primary">Join Now</Link>
          <Link to="/login" className="btn-secondary">Login</Link>
        </div>
      )}
    </div>
  )
}