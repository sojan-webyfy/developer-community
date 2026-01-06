import mongoose from "mongoose"

const uri = process.env.MONGODB_URI

export default async function connectDB() {
  if (mongoose.connection.readyState === 1) return
  await mongoose.connect(uri)
}
