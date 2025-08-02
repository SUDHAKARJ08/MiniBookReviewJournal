import { type NextRequest, NextResponse } from "next/server"
import { connectDB } from "@/lib/mongodb"
import { Review } from "@/lib/models"
import { verifyToken } from "@/lib/auth"
import { sendEmail, generateReviewStatusEmail } from "@/lib/email"
import { User } from "@/lib/models"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()

    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Admin access required" }, { status: 403 })
    }

    const { status } = await request.json()

    const review = await Review.findByIdAndUpdate(params.id, { status }, { new: true })

    if (!review) {
      return NextResponse.json({ message: "Review not found" }, { status: 404 })
    }

    // Get user information for email notification
    const user = await User.findById(review.userId)
    if (user && (status === "approved" || status === "rejected")) {
      const emailContent = generateReviewStatusEmail(user.username, review.title, status)
      await sendEmail({
        to: user.email,
        subject: emailContent.subject,
        html: emailContent.html,
      })
    }

    return NextResponse.json({ message: "Review updated successfully", review })
  } catch (error) {
    console.error("Review update error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB()

    const token = request.headers.get("authorization")?.replace("Bearer ", "")
    if (!token) {
      return NextResponse.json({ message: "No token provided" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json({ message: "Admin access required" }, { status: 403 })
    }

    const review = await Review.findByIdAndDelete(params.id)
    if (!review) {
      return NextResponse.json({ message: "Review not found" }, { status: 404 })
    }

    return NextResponse.json({ message: "Review deleted successfully" })
  } catch (error) {
    console.error("Review deletion error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
