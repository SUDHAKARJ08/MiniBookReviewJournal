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

    // Users can only see their own stats
    if (decoded.userId !== params.userId && decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
    }

    // Get all reviews for the user
    const reviews = await Review.find({ userId: params.userId })

    // Calculate statistics
    const totalReviews = reviews.length
    const approvedReviews = reviews.filter((r) => r.status === "approved").length
    const pendingReviews = reviews.filter((r) => r.status === "pending").length
    const rejectedReviews = reviews.filter((r) => r.status === "rejected").length

    // Calculate average rating
    const averageRating =
      reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0

    // Calculate favorite genres
    const genreCounts = reviews.reduce(
      (acc, review) => {
        acc[review.genre] = (acc[review.genre] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const favoriteGenres = Object.entries(genreCounts)
      .map(([genre, count]) => ({ genre, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)

    // Get recent activity (last 10 reviews)
    const recentActivity = reviews
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)

    const stats = {
      totalReviews,
      approvedReviews,
      pendingReviews,
      rejectedReviews,
      averageRating,
      favoriteGenres,
      recentActivity,
    }

    return NextResponse.json({ stats })
  } catch (error) {
    console.error("User stats fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
