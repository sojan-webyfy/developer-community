import mongoose from "mongoose"

const AudienceSchema = new mongoose.Schema(
  {
    ip: { type: String, unique: true },
    count: { type: Number, default: 1 }
  },
  { timestamps: true }
)

export default mongoose.models.AudienceInterest ||
  mongoose.model("AudienceInterest", AudienceSchema)
