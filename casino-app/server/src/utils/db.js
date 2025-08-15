import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'

let memoryServer

export async function connectDb() {
	const mongoUri = process.env.MONGO_URI
	if (mongoUri) {
		await mongoose.connect(mongoUri)
		console.log('Connected to MongoDB')
		return
	}
	memoryServer = await MongoMemoryServer.create()
	const uri = memoryServer.getUri()
	await mongoose.connect(uri)
	console.log('Connected to in-memory MongoDB')
}

export async function disconnectDb() {
	await mongoose.disconnect()
	if (memoryServer) await memoryServer.stop()
}