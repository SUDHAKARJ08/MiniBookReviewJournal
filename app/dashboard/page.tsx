"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { ReviewForm } from "@/components/review-form"
import { BookCard } from "@/components/book-card"
import { SearchFilters } from "@/components/search-filters"
import { ReadingGoals } from "@/components/reading-goals"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, BookOpen, Star, Target, BarChart3, Sparkles } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface Review {
  _id: string
  title: string
  author: string
  genre: string
  rating: number
  reviewText: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [reviews, setReviews] = useState<Review[]>([])
  const [myReviews, setMyReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [searchFilters, setSearchFilters] = useState({
    author: "",
    genre: "",
    rating: "",
  })

  useEffect(() => {
    fetchReviews()
    fetchMyReviews()
  }, [])

  const fetchReviews = async () => {
    try {
      const params = new URLSearchParams()
      if (searchFilters.author) params.append("author", searchFilters.author)
      if (searchFilters.genre) params.append("genre", searchFilters.genre)
      if (searchFilters.rating) params.append("rating", searchFilters.rating)

      const response = await fetch(`/api/review/search?${params}`)
      if (response.ok) {
        const data = await response.json()
        setReviews(data.reviews)
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
    }
  }

  const fetchMyReviews = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/review/user/${user?.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.ok) {
        const data = await response.json()
        setMyReviews(data.reviews)
      }
    } catch (error) {
      console.error("Error fetching my reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReviewSubmit = async (reviewData: any) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/review", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reviewData),
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Review submitted successfully! It will be reviewed by admins.",
        })
        fetchMyReviews()
      } else {
        const data = await response.json()
        toast({
          title: "Error",
          description: data.message || "Failed to submit review",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleDeleteReview = async (reviewId: string) => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/review/${reviewId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        toast({
          title: "Success",
          description: "Review deleted successfully",
        })
        fetchMyReviews()
      } else {
        toast({
          title: "Error",
          description: "Failed to delete review",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleSearch = () => {
    fetchReviews()
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {user?.username}! 📚</h1>
            <p className="text-gray-600">Discover new books, track your reading, and share your experiences</p>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Button asChild className="h-20 flex-col gap-2">
              <Link href="/recommendations">
                <Sparkles className="h-6 w-6" />
                Get Recommendations
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <Link href="/analytics">
                <BarChart3 className="h-6 w-6" />
                View Analytics
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-20 flex-col gap-2 bg-transparent">
              <Link href="/profile">
                <Target className="h-6 w-6" />
                My Profile
              </Link>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex-col gap-2 bg-transparent"
              onClick={() => window.location.reload()}
            >
              <BookOpen className="h-6 w-6" />
              Refresh Feed
            </Button>
          </div>

          <Tabs defaultValue="discover" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="discover">Discover Books</TabsTrigger>
              <TabsTrigger value="my-reviews">My Reviews ({myReviews.length})</TabsTrigger>
              <TabsTrigger value="add-review">Add Review</TabsTrigger>
              <TabsTrigger value="goals">Reading Goals</TabsTrigger>
            </TabsList>

            <TabsContent value="discover" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Discover Books
                  </CardTitle>
                  <CardDescription>Browse and search through book reviews from the community</CardDescription>
                </CardHeader>
                <CardContent>
                  <SearchFilters filters={searchFilters} onFiltersChange={setSearchFilters} onSearch={handleSearch} />
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((review) => (
                  <BookCard key={review._id} review={review} showActions={false} />
                ))}
              </div>

              {reviews.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No reviews found. Try adjusting your search filters.</p>
                    <Button asChild>
                      <Link href="/recommendations">
                        <Sparkles className="h-4 w-4 mr-2" />
                        Get Personalized Recommendations
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="my-reviews" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5" />
                    My Reviews
                  </CardTitle>
                  <CardDescription>Manage your book reviews and see their approval status</CardDescription>
                </CardHeader>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myReviews.map((review) => (
                  <BookCard
                    key={review._id}
                    review={review}
                    showActions={true}
                    onDelete={() => handleDeleteReview(review._id)}
                  />
                ))}
              </div>

              {myReviews.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <Star className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">You haven't written any reviews yet.</p>
                    <Button onClick={() => document.querySelector('[value="add-review"]')?.click()}>
                      <Plus className="h-4 w-4 mr-2" />
                      Write Your First Review
                    </Button>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="add-review">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Review
                  </CardTitle>
                  <CardDescription>Share your thoughts about a book you've read</CardDescription>
                </CardHeader>
                <CardContent>
                  <ReviewForm onSubmit={handleReviewSubmit} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="goals">
              <ReadingGoals userId={user?.id || ""} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
