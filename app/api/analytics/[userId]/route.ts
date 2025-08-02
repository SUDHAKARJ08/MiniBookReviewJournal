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

    // Users can only see their own analytics
    if (decoded.userId !== params.userId && decoded.role !== "admin") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 403 })
    }

    const reviews = await Review.find({ userId: params.userId })

    if (reviews.length === 0) {
      return NextResponse.json({ analytics: null })
    }

    // Genre Distribution
    const genreCounts = reviews.reduce(
      (acc, review) => {
        acc[review.genre] = (acc[review.genre] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const genreDistribution = Object.entries(genreCounts)
      .map(([genre, count]) => ({
        genre,
        count,
        percentage: Math.round((count / reviews.length) * 100),
      }))
      .sort((a, b) => b.count - a.count)

    // Rating Distribution
    const ratingCounts = reviews.reduce(
      (acc, review) => {
        acc[review.rating] = (acc[review.rating] || 0) + 1
        return acc
      },
      {} as Record<number, number>,
    )

    const ratingDistribution = [1, 2, 3, 4, 5].map((rating) => ({
      rating,
      count: ratingCounts[rating] || 0,
    }))

    // Monthly Activity
    const monthlyActivity = reviews.reduce(
      (acc, review) => {
        const month = new Date(review.createdAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
        })
        acc[month] = (acc[month] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    const monthlyActivityArray = Object.entries(monthlyActivity)
      .map(([month, reviews]) => ({ month, reviews }))
      .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime())

    // Reading Stats
    const totalBooks = reviews.length
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    const favoriteGenre = genreDistribution[0]?.genre || "N/A"
    const mostActiveMonth = Object.entries(monthlyActivity).sort(([, a], [, b]) => b - a)[0]?.[0] || "N/A"

    // Calculate reading streak (simplified - consecutive months with reviews)
    const sortedMonths = Object.keys(monthlyActivity).sort()
    let readingStreak = 0
    let currentStreak = 0

    for (let i = 0; i < sortedMonths.length; i++) {
      if (i === 0 || isConsecutiveMonth(sortedMonths[i - 1], sortedMonths[i])) {
        currentStreak++
      } else {
        currentStreak = 1
      }
      readingStreak = Math.max(readingStreak, currentStreak)
    }

    // Top Authors
    const authorCounts = reviews.reduce(
      (acc, review) => {
        if (!acc[review.author]) {
          acc[review.author] = { count: 0, totalRating: 0 }
        }
        acc[review.author].count++
        acc[review.author].totalRating += review.rating
        return acc
      },
      {} as Record<string, { count: number; totalRating: number }>,
    )

    const topAuthors = Object.entries(authorCounts)
      .map(([author, data]) => ({
        author,
        count: data.count,
        avgRating: data.totalRating / data.count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)

    const analytics = {
      genreDistribution,
      ratingDistribution,
      monthlyActivity: monthlyActivityArray,
      readingStats: {
        totalBooks,
        averageRating,
        favoriteGenre,
        mostActiveMonth,
        readingStreak,
      },
      topAuthors,
    }

    return NextResponse.json({ analytics })
  } catch (error) {
    console.error("Analytics fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

function isConsecutiveMonth(month1: string, month2: string): boolean {
  const date1 = new Date(month1)
  const date2 = new Date(month2)

  const nextMonth = new Date(date1)
  nextMonth.setMonth(nextMonth.getMonth() + 1)

  return nextMonth.getMonth() === date2.getMonth() && nextMonth.getFullYear() === date2.getFullYear()
}
