import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
	email: { type: String, unique: true, required: true, lowercase: true },
	passwordHash: { type: String, required: true },
	balance: { type: Number, default: 0 },
	role: { type: String, enum: ['user', 'admin'], default: 'user' },
	createdAt: { type: Date, default: Date.now }
})

userSchema.methods.setPassword = async function (password) {
	const salt = await bcrypt.genSalt(10)
	this.passwordHash = await bcrypt.hash(password, salt)
}

userSchema.methods.validatePassword = async function (password) {
	return bcrypt.compare(password, this.passwordHash)
}

export const User = mongoose.model('User', userSchema)