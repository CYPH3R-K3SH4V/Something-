import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { User } from '../models/User.js'
import { Transaction } from '../models/Transaction.js'

const router = Router()

router.get('/balance', authRequired, async (req, res) => {
	const user = await User.findById(req.user.id)
	res.json({ balance: user.balance })
})

router.post('/deposit', authRequired, async (req, res) => {
	const amount = Number(req.body.amount)
	if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' })
	const tx = await Transaction.create({ userId: req.user.id, type: 'deposit', amount, status: 'approved' })
	await User.findByIdAndUpdate(req.user.id, { $inc: { balance: amount } })
	res.json({ success: true, transaction: tx })
})

router.post('/withdraw', authRequired, async (req, res) => {
	const amount = Number(req.body.amount)
	if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' })
	const user = await User.findById(req.user.id)
	if (user.balance < amount) return res.status(400).json({ error: 'Insufficient balance' })
	const tx = await Transaction.create({ userId: req.user.id, type: 'withdrawal', amount, status: 'pending' })
	res.json({ success: true, transaction: tx })
})

export default router