import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { connectDb } from './utils/db.js'
import { bootstrap } from './utils/bootstrap.js'
import authRoutes from './routes/auth.js'
import walletRoutes from './routes/wallet.js'
import betRoutes from './routes/bet.js'
import adminRoutes from './routes/admin.js'

// Load env vars
dotenv.config()

const app = express()
const port = process.env.PORT || 4000

// Core middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))
app.use(helmet())

// Health check
app.get('/', (req, res) => {
	res.json({ status: 'ok', name: 'Casino API' })
})

// Feature routes
app.use('/api/auth', authRoutes)
app.use('/api/wallet', walletRoutes)
app.use('/api/bets', betRoutes)
app.use('/api/admin', adminRoutes)

// Error handler
app.use((err, req, res, next) => {
	console.error(err)
	res.status(err.status || 500).json({ error: err.message || 'Server error' })
})

// Connect DB and start server
connectDb().then(async () => {
	await bootstrap()
	app.listen(port, () => console.log(`API listening on :${port}`))
}).catch((err) => {
	console.error('Failed to start server', err)
	process.exit(1)
})