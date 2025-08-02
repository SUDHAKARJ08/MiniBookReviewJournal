import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"
import { verifyToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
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

    const { title, author, genre, rating, reviewText } = await request.json()

    const review = await Review.create({
      userId: decoded.userId,
      title,
      author,
      genre,
      rating,
      reviewText,
      status: "pending",
    })

    return NextResponse.json({ message: "Review submitted successfully", reviewId: review._id }, { status: 201 })
  } catch (error) {
    console.error("Review creation error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
