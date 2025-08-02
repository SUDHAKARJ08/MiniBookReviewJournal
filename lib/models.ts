import mongoose from "mongoose"

// User Schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user"],
      default: "user",
    },
  },
  {
    timestamps: true,
  },
)

// Admin Schema
const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["admin"],
      default: "admin",
    },
  },
  {
    timestamps: true,
  },
)

// Review Schema
const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    genre: {
      type: String,
      required: true,
      enum: [
        "Fiction",
        "Non-Fiction",
        "Mystery",
        "Romance",
        "Science Fiction",
        "Fantasy",
        "Biography",
        "History",
        "Self-Help",
        "Business",
        "Other",
      ],
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    reviewText: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
)

// Reading Goal Schema
const readingGoalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    year: {
      type: Number,
      required: true,
    },
    targetBooks: {
      type: Number,
      required: true,
      min: 1,
    },
    currentBooks: {
      type: Number,
      default: 0,
    },
    targetGenres: [
      {
        type: String,
        enum: [
          "Fiction",
          "Non-Fiction",
          "Mystery",
          "Romance",
          "Science Fiction",
          "Fantasy",
          "Biography",
          "History",
          "Self-Help",
          "Business",
          "Other",
        ],
      },
    ],
    completedGenres: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  },
)

// Ensure unique reading goal per user per year
readingGoalSchema.index({ userId: 1, year: 1 }, { unique: true })

export const User = mongoose.models.User || mongoose.model("User", userSchema)
export const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema)
export const Review = mongoose.models.Review || mongoose.model("Review", reviewSchema)
export const ReadingGoal = mongoose.models.ReadingGoal || mongoose.model("ReadingGoal", readingGoalSchema)
