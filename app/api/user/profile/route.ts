import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { User } from "@/lib/models"
import { verifyToken } from "@/lib/auth"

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

    const { username, email } = await request.json()

    // Check if username or email already exists (excluding current user)
    const existingUser = await User.findOne({
      $and: [{ _id: { $ne: decoded.userId } }, { $or: [{ email }, { username }] }],
    })

    if (existingUser) {
      return NextResponse.json({ message: "Username or email already exists" }, { status: 400 })
    }

    // Update user profile
    const updatedUser = await User.findByIdAndUpdate(
      decoded.userId,
      { username, email },
      { new: true, select: "-password" },
    )

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 })
    }

    return NextResponse.json({
      message: "Profile updated successfully",
      user: updatedUser,
    })
  } catch (error) {
    console.error("Profile update error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
