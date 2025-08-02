const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/book_review_journal"

// Schemas (simplified for seeding)
const userSchema = new mongoose.Schema(
  {
    username: String,
    email: String,
    password: String,
    role: { type: String, default: "user" },
  },
  { timestamps: true },
)

const adminSchema = new mongoose.Schema(
  {
    username: String,
    email: String,
    password: String,
    role: { type: String, default: "admin" },
  },
  { timestamps: true },
)

const reviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: String,
    author: String,
    genre: String,
    rating: Number,
    reviewText: String,
    status: { type: String, default: "pending" },
  },
  { timestamps: true },
)

const User = mongoose.model("User", userSchema)
const Admin = mongoose.model("Admin", adminSchema)
const Review = mongoose.model("Review", reviewSchema)

// Sample data
const sampleUsers = [
  {
    username: "bookworm123",
    email: "bookworm@example.com",
    password: "password123",
    role: "user",
  },
  {
    username: "readerlover",
    email: "reader@example.com",
    password: "password123",
    role: "user",
  },
  {
    username: "literaturefan",
    email: "literature@example.com",
    password: "password123",
    role: "user",
  },
]

const sampleAdmin = {
  username: "admin",
  email: "admin@example.com",
  password: "admin123",
  role: "admin",
}

const sampleReviews = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    rating: 5,
    reviewText:
      "A masterpiece of American literature. Fitzgerald's prose is beautiful and the story is both tragic and compelling. The themes of wealth, love, and the American Dream are expertly woven throughout.",
    status: "approved",
  },
  {
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    rating: 5,
    reviewText:
      "An incredibly powerful story about justice, morality, and growing up in the American South. Scout's perspective makes this both accessible and profound.",
    status: "approved",
  },
  {
    title: "1984",
    author: "George Orwell",
    genre: "Science Fiction",
    rating: 4,
    reviewText:
      "A chilling dystopian novel that feels more relevant than ever. Orwell's vision of totalitarianism is both terrifying and thought-provoking.",
    status: "approved",
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    rating: 4,
    reviewText:
      "Austen's wit and social commentary shine in this classic romance. Elizabeth Bennet is one of literature's most memorable heroines.",
    status: "pending",
  },
  {
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    genre: "Fiction",
    rating: 3,
    reviewText:
      "Holden Caulfield's voice is unique and authentic, though the story can feel meandering at times. Still a significant work of American literature.",
    status: "pending",
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    rating: 5,
    reviewText:
      "An epic space opera with incredible world-building. Herbert creates a complex universe with rich political intrigue and fascinating characters.",
    status: "approved",
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    rating: 4,
    reviewText:
      "A delightful adventure story that serves as the perfect introduction to Middle-earth. Bilbo's journey is both exciting and heartwarming.",
    status: "approved",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    rating: 4,
    reviewText:
      "A fascinating look at human history and development. Harari presents complex ideas in an accessible way, though some arguments could be stronger.",
    status: "rejected",
  },
]

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI)
    console.log("Connected to MongoDB")

    // Clear existing data
    await User.deleteMany({})
    await Admin.deleteMany({})
    await Review.deleteMany({})
    console.log("Cleared existing data")

    // Create users
    const hashedPassword = await bcrypt.hash("password123", 12)
    const users = await User.create(
      sampleUsers.map((user) => ({
        ...user,
        password: hashedPassword,
      })),
    )
    console.log(`Created ${users.length} users`)

    // Create admin
    const adminHashedPassword = await bcrypt.hash("admin123", 12)
    const admin = await Admin.create({
      ...sampleAdmin,
      password: adminHashedPassword,
    })
    console.log("Created admin user")

    // Create reviews
    const reviews = await Review.create(
      sampleReviews.map((review, index) => ({
        ...review,
        userId: users[index % users.length]._id,
      })),
    )
    console.log(`Created ${reviews.length} reviews`)

    console.log("\n=== Seeding Complete ===")
    console.log("Sample Users:")
    console.log("- bookworm@example.com / password123")
    console.log("- reader@example.com / password123")
    console.log("- literature@example.com / password123")
    console.log("\nAdmin User:")
    console.log("- admin@example.com / admin123")
    console.log("\nReviews created with various statuses for testing")
  } catch (error) {
    console.error("Seeding error:", error)
  } finally {
    await mongoose.disconnect()
    console.log("Disconnected from MongoDB")
  }
}

// Run the seeding function
seedDatabase()
