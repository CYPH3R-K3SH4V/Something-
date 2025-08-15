import { User } from '../models/User.js'

// Ensures an admin user exists for demo/testing
export async function bootstrap() {
	const email = process.env.ADMIN_EMAIL
	const password = process.env.ADMIN_PASSWORD
	if (!email || !password) return
	let user = await User.findOne({ email })
	if (!user) {
		user = new User({ email, role: 'admin' })
		await user.setPassword(password)
		await user.save()
		console.log(`Seeded admin user: ${email}`)
		return
	}
	if (user.role !== 'admin') {
		user.role = 'admin'
		await user.save()
		console.log(`Upgraded user to admin: ${email}`)
	}
}