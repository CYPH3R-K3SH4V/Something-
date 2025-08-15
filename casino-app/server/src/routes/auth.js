import { Router } from 'express'
import jwt from 'jsonwebtoken'
import { body, validationResult } from 'express-validator'
import { User } from '../models/User.js'

const router = Router()

router.post('/signup',
	body('email').isEmail(),
	body('password').isLength({ min: 6 }),
	async (req, res) => {
		const errors = validationResult(req)
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
		const { email, password } = req.body
		const exists = await User.findOne({ email })
		if (exists) return res.status(400).json({ error: 'Email already in use' })
		const user = new User({ email })
		await user.setPassword(password)
		await user.save()
		const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
		res.json({ token, user: { id: user._id, email: user.email, balance: user.balance, role: user.role } })
	}
)

router.post('/login',
	body('email').isEmail(),
	body('password').notEmpty(),
	async (req, res) => {
		const errors = validationResult(req)
		if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
		const { email, password } = req.body
		const user = await User.findOne({ email })
		if (!user) return res.status(401).json({ error: 'Invalid credentials' })
		const valid = await user.validatePassword(password)
		if (!valid) return res.status(401).json({ error: 'Invalid credentials' })
		const token = jwt.sign({ id: user._id, email: user.email, role: user.role }, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' })
		res.json({ token, user: { id: user._id, email: user.email, balance: user.balance, role: user.role } })
	}
)

export default router