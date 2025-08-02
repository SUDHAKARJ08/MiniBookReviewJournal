import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"
import { verifyToken } from "@/lib/auth"

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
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

    const review = await Review.findById(params.id)
    if (!review) {
      return NextResponse.json({ message: "Review not found" }, { status: 404 })
    }

    // Users can only delete their own reviews, admins can delete any
    if (review.userId.toString() !== decoded.userId && decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
    }

    await Review.findByIdAndDelete(params.id)

    return NextResponse.json({ message: "Review deleted successfully" })
  } catch (error) {
    console.error("Review deletion error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
