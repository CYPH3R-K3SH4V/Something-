const redNumbers = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36])

export function spinRoulette(selection, betAmount) {
	const number = Math.floor(Math.random() * 37) // 0-36
	let payout = 0
	let result = `${number}`
	const color = number === 0 ? 'green' : (redNumbers.has(number) ? 'red' : 'black')
	if (selection === 'red' || selection === 'black' || selection === 'green') {
		if (selection === color) payout = betAmount * (selection === 'green' ? 17 : 2)
		result = color
	} else if (/^\d+$/.test(selection)) {
		const selNum = parseInt(selection, 10)
		if (selNum === number) payout = betAmount * 36
	}
	return { number, color, payout, result }
}