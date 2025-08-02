import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"
import { verifyToken } from "@/lib/auth"

export async function GET(request: NextRequest, { params }: { params: { userId: string } }) {
  try {
    await connectDB()

    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 })
    }

    // Users can only see their own reviews
    if (decoded.userId !== params.userId && decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
    }

    const reviews = await Review.find({ userId: params.userId }).sort({ createdAt: -1 })

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("User reviews fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
