import { Router } from 'express'
import { authRequired } from '../middleware/auth.js'
import { User } from '../models/User.js'
import { Bet } from '../models/Bet.js'
import { spinSlots } from '../services/gameEngine/slots.js'
import { spinRoulette } from '../services/gameEngine/roulette.js'

const router = Router()

router.post('/slots', authRequired, async (req, res) => {
	const amount = Number(req.body.amount)
	if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' })
	const user = await User.findById(req.user.id)
	if (user.balance < amount) return res.status(400).json({ error: 'Insufficient balance' })
	const { reels, payout } = spinSlots(amount)
	user.balance -= amount
	user.balance += payout
	await user.save()
	const bet = await Bet.create({ userId: user._id, game: 'slots', amount, selection: reels.join('|'), result: reels.join('|'), payout })
	res.json({ reels, payout, balance: user.balance, betId: bet._id })
})

router.post('/roulette', authRequired, async (req, res) => {
	const amount = Number(req.body.amount)
	const selection = String(req.body.selection || '').toLowerCase()
	if (!amount || amount <= 0) return res.status(400).json({ error: 'Invalid amount' })
	const user = await User.findById(req.user.id)
	if (user.balance < amount) return res.status(400).json({ error: 'Insufficient balance' })
	const { number, color, payout, result } = spinRoulette(selection, amount)
	user.balance -= amount
	user.balance += payout
	await user.save()
	const bet = await Bet.create({ userId: user._id, game: 'roulette', amount, selection, result: `${number} ${color}`, payout })
	res.json({ number, color, payout, balance: user.balance, betId: bet._id })
})

export default router