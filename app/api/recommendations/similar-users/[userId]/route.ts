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

    // Get current user's reviews and preferences
    const userReviews = await Review.find({ userId: params.userId, status: "approved" })

    if (userReviews.length === 0) {
      return NextResponse.json({ users: [] })
    }

    const userGenres = userReviews.map((r) => r.genre)
    const userAvgRating = userReviews.reduce((sum, r) => sum + r.rating, 0) / userReviews.length

    // Find users with similar preferences
    const similarUsers = await Review.aggregate([
      {
        $match: {
          userId: { $ne: params.userId },
          status: "approved",
        },
      },
      {
        $group: {
          _id: "$userId",
          reviews: { $push: "$$ROOT" },
          avgRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 },
          genres: { $addToSet: "$genre" },
        },
      },
      {
        $match: {
          reviewCount: { $gte: 3 }, // At least 3 reviews
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "userInfo",
        },
      },
      {
        $project: {
          _id: 1,
          username: { $arrayElemAt: ["$userInfo.username", 0] },
          avgRating: 1,
          reviewCount: 1,
          genres: 1,
          favoriteGenres: { $slice: ["$genres", 3] },
        },
      },
    ])

    // Calculate similarity scores
    const usersWithSimilarity = similarUsers
      .map((user) => {
        const commonGenres = user.genres.filter((genre: string) => userGenres.includes(genre))
        const genreSimilarity = commonGenres.length / Math.max(userGenres.length, user.genres.length)
        const ratingSimilarity = 1 - Math.abs(user.avgRating - userAvgRating) / 5

        const similarity = Math.round((genreSimilarity * 0.7 + ratingSimilarity * 0.3) * 100)

        return {
          ...user,
          similarity,
        }
      })
      .filter((user) => user.similarity >= 30) // At least 30% similarity
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 6)

    return NextResponse.json({ users: usersWithSimilarity })
  } catch (error) {
    console.error("Similar users error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
