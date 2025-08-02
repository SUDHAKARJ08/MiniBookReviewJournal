import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"
import { verifyToken } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Admin access required" }, { status: 403 })
    }

    const reviews = await Review.find({}).populate("userId", "username email").sort({ createdAt: -1 })

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("Admin reviews fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
