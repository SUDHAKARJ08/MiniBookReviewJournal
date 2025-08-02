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

    // Get user's reviews to understand preferences
    const userReviews = await Review.find({ userId: params.userId, status: "approved" })

    if (userReviews.length === 0) {
      return NextResponse.json({ recommendations: [] })
    }

    // Analyze user preferences
    const userGenres = userReviews.map((r) => r.genre)
    const userAvgRating = userReviews.reduce((sum, r) => sum + r.rating, 0) / userReviews.length
    const favoriteGenres = [...new Set(userGenres)]

    // Find similar books based on genres and high ratings
    const recommendations = await Review.find({
      userId: { $ne: params.userId },
      status: "approved",
      genre: { $in: favoriteGenres },
      rating: { $gte: Math.max(3, userAvgRating - 1) },
    })
      .populate("userId", "username")
      .sort({ rating: -1, createdAt: -1 })
      .limit(12)

    // Add recommendation reasons and similarity scores
    const enrichedRecommendations = recommendations.map((rec) => {
      const genreMatch = userGenres.includes(rec.genre)
      const ratingMatch = Math.abs(rec.rating - userAvgRating) <= 1

      let reason = ""
      let similarity = 0

      if (genreMatch && ratingMatch) {
        reason = `You enjoy ${rec.genre} books and this has a similar rating to your preferences`
        similarity = 0.9
      } else if (genreMatch) {
        reason = `Based on your interest in ${rec.genre} books`
        similarity = 0.7
      } else if (ratingMatch) {
        reason = `Highly rated book that matches your rating preferences`
        similarity = 0.6
      } else {
        reason = "Popular book in your preferred genres"
        similarity = 0.5
      }

      return {
        ...rec.toObject(),
        reason,
        similarity,
      }
    })

    return NextResponse.json({ recommendations: enrichedRecommendations })
  } catch (error) {
    console.error("Personal recommendations error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
