import { type NextRequest, NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { connectDB } from "@/lib/mongodb"
import { Admin } from "@/lib/models"

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const { username, email, password, adminKey } = await request.json()

    // Verify admin key
    if (adminKey !== process.env.ADMIN_REGISTRATION_KEY) {
      return NextResponse.json({ message: "Invalid admin registration key" }, { status: 403 })
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [{ email }, { username }],
    })

    if (existingAdmin) {
      return NextResponse.json({ message: "Admin already exists with this email or username" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create admin
    const admin = await Admin.create({
      username,
      email,
      password: hashedPassword,
      role: "admin",
    })

    return NextResponse.json({ message: "Admin created successfully", adminId: admin._id }, { status: 201 })
  } catch (error) {
    console.error("Admin registration error:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
