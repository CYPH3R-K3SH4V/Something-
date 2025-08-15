export function spinSlots(betAmount) {
	const symbols = ['🍒', '🍋', '⭐', '🔔', '7']
	const reels = [0, 0, 0].map(() => symbols[Math.floor(Math.random() * symbols.length)])
	let multiplier = 0
	if (reels[0] === reels[1] && reels[1] === reels[2]) {
		const symbol = reels[0]
		const table = { '🍒': 3, '🍋': 4, '⭐': 5, '🔔': 8, '7': 10 }
		multiplier = table[symbol] || 0
	} else if (new Set(reels).size === 2) {
		multiplier = 1.5
	}
	const payout = Math.floor(betAmount * multiplier)
	return { reels, payout }
}