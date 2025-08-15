import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../lib/api.js'

export default function Roulette() {
  const { refreshBalance } = useAuth()
  const [bet, setBet] = useState('10')
  const [selection, setSelection] = useState('red')
  const [spinning, setSpinning] = useState(false)
  const [last, setLast] = useState(null)

  const spin = async () => {
    const amount = Number(bet)
    if (!amount || amount <= 0) return
    setSpinning(true)
    try {
      const { data } = await api.post('/bets/roulette', { amount, selection })
      setLast({ number: data.number, color: data.color, payout: data.payout })
      await refreshBalance()
    } finally {
      setSpinning(false)
    }
  }

  return (
    <div className="max-w-sm mx-auto w-full space-y-4">
      <div className="neon-card rounded-xl p-6 flex items-center justify-center">
        <motion.div animate={{ rotate: spinning ? 720 : 0 }} transition={{ duration: 1 }} className="w-48 h-48 rounded-full border-4 border-neutral-800 relative">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(var(--c1),var(--c2))]" style={{ '--c1': '#ef4444 0 25%, #111 25% 50%', '--c2': '#22d3ee 50% 75%, #111 75% 100%' }} />
          <div className="absolute inset-4 rounded-full bg-neutral-900/80" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs text-neutral-400">Spin</div>
        </motion.div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <select value={selection} onChange={(e) => setSelection(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2">
          <option value="red">Red (2x)</option>
          <option value="black">Black (2x)</option>
          <option value="green">Green (17x)</option>
          <option value="7">Number 7 (36x)</option>
        </select>
        <input value={bet} onChange={(e) => setBet(e.target.value)} className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2" />
      </div>
      <button onClick={spin} disabled={spinning} className="btn-primary w-full">{spinning ? 'Spinning...' : 'Place Bet'}</button>
      {last && (
        <div className="text-sm text-neutral-400">Result: <span className="text-cyan-300 font-semibold">{last.number} {last.color}</span> · Payout: <span className="text-cyan-300 font-semibold">${last.payout}</span></div>
      )}
    </div>
  )
}