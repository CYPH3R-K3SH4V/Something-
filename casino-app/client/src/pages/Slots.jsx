import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext.jsx'
import api from '../lib/api.js'

export default function Slots() {
  const { refreshBalance } = useAuth()
  const [bet, setBet] = useState('10')
  const [reels, setReels] = useState(['❔','❔','❔'])
  const [spinning, setSpinning] = useState(false)
  const [payout, setPayout] = useState(0)

  useEffect(() => { setPayout(0) }, [])

  const spin = async () => {
    const amount = Number(bet)
    if (!amount || amount <= 0) return
    setSpinning(true)
    setPayout(0)
    setReels(['🍒','🍋','⭐'])
    setTimeout(async () => {
      try {
        const { data } = await api.post('/bets/slots', { amount })
        setReels(data.reels)
        setPayout(data.payout)
        await refreshBalance()
      } finally {
        setSpinning(false)
      }
    }, 800)
  }

  return (
    <div className="max-w-sm mx-auto w-full space-y-4">
      <div className="neon-card rounded-xl p-4">
        <div className="grid grid-cols-3 gap-2 text-3xl text-center">
          {reels.map((r, i) => (
            <motion.div key={i} animate={{ rotate: spinning ? 360 : 0 }} transition={{ duration: 0.6 }} className="rounded-lg bg-neutral-800 py-6">
              {r}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="flex gap-2 items-center">
        <input value={bet} onChange={(e) => setBet(e.target.value)} className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2" />
        <button onClick={spin} disabled={spinning} className="btn-primary">{spinning ? 'Spinning...' : 'Spin'}</button>
      </div>
      <div className="text-sm text-neutral-400">Payout: <span className="text-cyan-300 font-semibold">${payout}</span></div>
    </div>
  )
}