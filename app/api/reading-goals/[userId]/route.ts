import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { ReadingGoal, Review } from "@/lib/models"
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

    const currentYear = new Date().getFullYear()
    let goal = await ReadingGoal.findOne({ userId: params.userId, year: currentYear })

    if (goal) {
      // Update current progress
      const currentYearReviews = await Review.find({
        userId: params.userId,
        status: "approved",
        createdAt: {
          $gte: new Date(currentYear, 0, 1),
          $lt: new Date(currentYear + 1, 0, 1),
        },
      })

      const currentBooks = currentYearReviews.length
      const completedGenres = [...new Set(currentYearReviews.map((r) => r.genre))].filter((genre) =>
        goal.targetGenres.includes(genre),
      )

      goal = await ReadingGoal.findByIdAndUpdate(goal._id, { currentBooks, completedGenres }, { new: true })
    }

    return NextResponse.json({ goal })
  } catch (error) {
    console.error("Reading goal fetch error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
