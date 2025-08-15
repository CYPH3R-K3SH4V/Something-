import { Router } from 'express'
import { adminRequired, authRequired } from '../middleware/auth.js'
import { User } from '../models/User.js'
import { Transaction } from '../models/Transaction.js'
import { Bet } from '../models/Bet.js'

const router = Router()

router.get('/users', authRequired, adminRequired, async (req, res) => {
	const users = await User.find({}, 'email balance role createdAt')
	res.json({ users })
})

router.get('/transactions', authRequired, adminRequired, async (req, res) => {
	const transactions = await Transaction.find().sort({ createdAt: -1 }).limit(200)
	res.json({ transactions })
})

router.post('/withdrawals/:id/approve', authRequired, adminRequired, async (req, res) => {
	const tx = await Transaction.findById(req.params.id)
	if (!tx || tx.type !== 'withdrawal') return res.status(404).json({ error: 'Not found' })
	if (tx.status !== 'pending') return res.status(400).json({ error: 'Already processed' })
	const user = await User.findById(tx.userId)
	if (user.balance < tx.amount) return res.status(400).json({ error: 'Insufficient user balance' })
	user.balance -= tx.amount
	await user.save()
	tx.status = 'approved'
	await tx.save()
	res.json({ success: true })
})

router.post('/withdrawals/:id/reject', authRequired, adminRequired, async (req, res) => {
	const tx = await Transaction.findById(req.params.id)
	if (!tx || tx.type !== 'withdrawal') return res.status(404).json({ error: 'Not found' })
	if (tx.status !== 'pending') return res.status(400).json({ error: 'Already processed' })
	tx.status = 'rejected'
	await tx.save()
	res.json({ success: true })
})

router.get('/stats', authRequired, adminRequired, async (req, res) => {
	const [totalUsers, totalBetsAgg, totalPayoutsAgg] = await Promise.all([
		User.countDocuments(),
		Bet.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]),
		Bet.aggregate([{ $group: { _id: null, total: { $sum: '$payout' } } }])
	])
	const totalBets = totalBetsAgg[0]?.total || 0
	const totalPayouts = totalPayoutsAgg[0]?.total || 0
	res.json({ totalUsers, totalBets, totalPayouts })
})

export default router