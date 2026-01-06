import connectDB from "@/app/lib/mongodb"
import AudienceInterest from "@/models/AudienceInterest"

export async function POST(request) {
  await connectDB()

  const forwardedFor = request.headers.get("x-forwarded-for")
  const realIp = request.headers.get("x-real-ip")

  const ip =
    forwardedFor?.split(",")[0] ||
    realIp ||
    "unknown"

  const existing = await AudienceInterest.findOne({ ip })

  if (existing) {
    return Response.json({ success: true, alreadyCounted: true })
  }

  await AudienceInterest.create({ ip })

  return Response.json({ success: true, counted: true })
}

export async function GET() {
  await connectDB()

  const count = await AudienceInterest.countDocuments()

  return Response.json({
    success: true,
    count
  })
}
