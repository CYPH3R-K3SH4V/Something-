import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function Admin() {
  const [users, setUsers] = useState([])
  const [txs, setTxs] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const fetchAll = async () => {
    setLoading(true)
    const [{ data: u }, { data: t }, { data: s }] = await Promise.all([
      api.get('/admin/users'), api.get('/admin/transactions'), api.get('/admin/stats')
    ])
    setUsers(u.users)
    setTxs(t.transactions)
    setStats(s)
    setLoading(false)
  }
  useEffect(() => { fetchAll() }, [])

  const approve = async (id) => { await api.post(`/admin/withdrawals/${id}/approve`); fetchAll() }
  const reject = async (id) => { await api.post(`/admin/withdrawals/${id}/reject`); fetchAll() }

  if (loading) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        <div className="neon-card rounded-xl p-4"><div className="text-xs text-neutral-400">Users</div><div className="text-xl font-bold">{stats.totalUsers}</div></div>
        <div className="neon-card rounded-xl p-4"><div className="text-xs text-neutral-400">Total Bets</div><div className="text-xl font-bold">${stats.totalBets}</div></div>
        <div className="neon-card rounded-xl p-4"><div className="text-xs text-neutral-400">Total Payouts</div><div className="text-xl font-bold">${stats.totalPayouts}</div></div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Users</h2>
        <div className="overflow-x-auto text-sm">
          <table className="w-full">
            <thead className="text-neutral-400 text-left">
              <tr><th className="p-2">Email</th><th className="p-2">Balance</th><th className="p-2">Role</th><th className="p-2">Joined</th></tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id} className="border-t border-neutral-800">
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">${u.balance}</td>
                  <td className="p-2">{u.role}</td>
                  <td className="p-2">{new Date(u.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Transactions</h2>
        <div className="overflow-x-auto text-sm">
          <table className="w-full">
            <thead className="text-neutral-400 text-left">
              <tr><th className="p-2">User</th><th className="p-2">Type</th><th className="p-2">Amount</th><th className="p-2">Status</th><th className="p-2">Action</th></tr>
            </thead>
            <tbody>
              {txs.map(tx => (
                <tr key={tx._id} className="border-t border-neutral-800">
                  <td className="p-2">{tx.userId}</td>
                  <td className="p-2">{tx.type}</td>
                  <td className="p-2">${tx.amount}</td>
                  <td className="p-2">{tx.status}</td>
                  <td className="p-2">
                    {tx.type === 'withdrawal' && tx.status === 'pending' && (
                      <div className="flex gap-2">
                        <button onClick={() => approve(tx._id)} className="btn-primary px-2 py-1 text-xs">Approve</button>
                        <button onClick={() => reject(tx._id)} className="btn-secondary px-2 py-1 text-xs">Reject</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}