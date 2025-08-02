import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const author = searchParams.get("author")
    const genre = searchParams.get("genre")
    const rating = searchParams.get("rating")

    // Build query for approved reviews only
    const query: any = { status: "approved" }

    if (author) {
      query.author = { $regex: author, $options: "i" }
    }

    if (genre) {
      query.genre = genre
    }

    if (rating) {
      query.rating = { $gte: Number.parseInt(rating) }
    }

    const reviews = await Review.find(query).populate("userId", "username").sort({ createdAt: -1 }).limit(50)

    return NextResponse.json({ reviews })
  } catch (error) {
    console.error("Review search error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
