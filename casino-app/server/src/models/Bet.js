import mongoose from 'mongoose'

const betSchema = new mongoose.Schema({
	userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
	game: { type: String, enum: ['slots', 'roulette'], required: true },
	amount: { type: Number, required: true },
	selection: { type: String },
	result: { type: String },
	payout: { type: Number, default: 0 },
	createdAt: { type: Date, default: Date.now }
})

export const Bet = mongoose.model('Bet', betSchema)