import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { ReadingGoal } from "@/lib/models"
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

    const { targetBooks, targetGenres, year } = await request.json()

    const goal = await ReadingGoal.create({
      userId: decoded.userId,
      year,
      targetBooks,
      targetGenres,
      currentBooks: 0,
      completedGenres: [],
    })

    return NextResponse.json({ message: "Reading goal created successfully", goal }, { status: 201 })
  } catch (error) {
    console.error("Reading goal creation error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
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

    const { goalId, targetBooks, targetGenres } = await request.json()

    const goal = await ReadingGoal.findOneAndUpdate(
      { _id: goalId, userId: decoded.userId },
      { targetBooks, targetGenres },
      { new: true },
    )

    if (!goal) {
      return NextResponse.json({ message: "Reading goal not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Reading goal updated successfully", goal })
  } catch (error) {
    console.error("Reading goal update error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
