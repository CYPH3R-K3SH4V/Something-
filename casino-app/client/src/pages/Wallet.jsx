import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Wallet() {
  const { user, refreshBalance, deposit, withdraw } = useAuth()
  const [amount, setAmount] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => { refreshBalance() }, [])

  const onDeposit = async () => {
    setMessage('')
    const num = Number(amount)
    if (!num || num <= 0) return setMessage('Enter a valid amount')
    await deposit(num)
    setMessage('Deposit complete')
  }

  const onWithdraw = async () => {
    setMessage('')
    const num = Number(amount)
    if (!num || num <= 0) return setMessage('Enter a valid amount')
    try {
      await withdraw(num)
      setMessage('Withdrawal requested (pending approval)')
    } catch (e) {
      setMessage(e.response?.data?.error || 'Withdraw failed')
    }
  }

  return (
    <div className="max-w-sm mx-auto w-full space-y-4">
      <div className="neon-card rounded-xl p-4">
        <div className="text-sm text-neutral-400">Balance</div>
        <div className="text-2xl font-bold text-cyan-300">${user?.balance?.toFixed(2) || '0.00'}</div>
      </div>

      <div className="space-y-2">
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2" />
        <div className="flex gap-2">
          <button onClick={onDeposit} className="btn-primary flex-1">Deposit</button>
          <button onClick={onWithdraw} className="btn-secondary flex-1">Withdraw</button>
        </div>
        {message && <div className="text-xs text-neutral-400">{message}</div>}
      </div>
    </div>
  )
}