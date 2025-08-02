# Book Review Journal

A full-stack web application for book reviews and recommendations built with Next.js, MongoDB, and TypeScript.

## Features

### User Features
- **User Registration & Authentication**: Secure signup and login system
- **Add Book Reviews**: Submit reviews with title, author, genre, rating (1-5 stars), and detailed review text
- **Search & Filter**: Find books by author, genre, and minimum rating
- **My Reviews**: View and manage your own reviews with status tracking
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Admin Features
- **Admin Dashboard**: Comprehensive overview with review statistics
- **Review Moderation**: Approve, reject, or delete any review
- **User Management**: View all reviews with user information
- **Status Tracking**: Monitor pending, approved, and rejected reviews

### Technical Features
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Role-based access control
- **Real-time Updates**: Dynamic content updates without page refresh
- **Modern UI**: Clean, intuitive interface with Tailwind CSS
- **Database Integration**: MongoDB with Mongoose ODM

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Tailwind CSS, shadcn/ui components
- **Password Hashing**: bcryptjs

## Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB running locally or MongoDB Atlas account

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd book-review-journal
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   \`\`\`env
   MONGODB_URI=mongodb://localhost:27017/book_review_journal
   JWT_SECRET=your-super-secret-jwt-key-here
   ADMIN_REGISTRATION_KEY=admin-secret-key-2024
   \`\`\`

4. **Start MongoDB**
   Make sure MongoDB is running on your system or update the connection string for MongoDB Atlas.

5. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### For Users
1. **Sign Up**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **Add Reviews**: Use the dashboard to submit book reviews
4. **Browse Books**: Discover new books through the search and filter system
5. **Manage Reviews**: View and delete your own reviews

### For Admins
1. **Admin Registration**: Register at `/admin/register` with the admin key
2. **Admin Login**: Sign in at `/admin/login`
3. **Review Management**: Approve, reject, or delete reviews
4. **Monitor Activity**: View statistics and user activity

## API Endpoints

### Authentication
- `POST /api/auth/user/register` - User registration
- `POST /api/auth/user/login` - User login
- `POST /api/auth/admin/register` - Admin registration
- `POST /api/auth/admin/login` - Admin login

### Reviews
- `POST /api/review` - Create new review
- `GET /api/review/search` - Search reviews with filters
- `GET /api/review/user/:userId` - Get user's reviews
- `DELETE /api/review/:id` - Delete review

### Admin
- `GET /api/admin/reviews` - Get all reviews (admin only)
- `PUT /api/admin/review/:id` - Update review status (admin only)
- `DELETE /api/admin/review/:id` - Delete review (admin only)

## Database Schema

### User
\`\`\`javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: "user"),
  timestamps: true
}
\`\`\`

### Admin
\`\`\`javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (default: "admin"),
  timestamps: true
}
\`\`\`

### Review
\`\`\`javascript
{
  userId: ObjectId (ref: User),
  title: String (required),
  author: String (required),
  genre: String (required, enum),
  rating: Number (1-5, required),
  reviewText: String (required),
  status: String (enum: pending/approved/rejected),
  timestamps: true
}
\`\`\`

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@bookreviewjournal.com or create an issue in the repository.
