import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    // Get trending books from the last 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    // Aggregate to find books with most reviews and highest average ratings
    const trending = await Review.aggregate([
      {
        $match: {
          status: "approved",
          createdAt: { $gte: thirtyDaysAgo },
        },
      },
      {
        $group: {
          _id: { title: "$title", author: "$author" },
          avgRating: { $avg: "$rating" },
          reviewCount: { $sum: 1 },
          latestReview: { $last: "$$ROOT" },
        },
      },
      {
        $match: {
          reviewCount: { $gte: 2 }, // At least 2 reviews
          avgRating: { $gte: 3.5 }, // Average rating of 3.5+
        },
      },
      {
        $sort: {
          reviewCount: -1,
          avgRating: -1,
        },
      },
      {
        $limit: 10,
      },
      {
        $lookup: {
          from: "users",
          localField: "latestReview.userId",
          foreignField: "_id",
          as: "userId",
        },
      },
      {
        $project: {
          _id: "$latestReview._id",
          title: "$latestReview.title",
          author: "$latestReview.author",
          genre: "$latestReview.genre",
          rating: "$avgRating",
          reviewText: "$latestReview.reviewText",
          status: "$latestReview.status",
          createdAt: "$latestReview.createdAt",
          userId: { $arrayElemAt: ["$userId", 0] },
          reviewCount: 1,
        },
      },
    ])

    return NextResponse.json({ trending })
  } catch (error) {
    console.error("Trending recommendations error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
