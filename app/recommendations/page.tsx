"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { ProtectedRoute } from "@/components/protected-route"
import { Header } from "@/components/header"
import { BookCard } from "@/components/book-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, TrendingUp, Users, RefreshCw } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Recommendation {
  _id: string
  title: string
  author: string
  genre: string
  rating: number
  reviewText: string
  status: string
  createdAt: string
  userId: {
    username: string
  }
  reason: string
  similarity: number
}

export default function RecommendationsPage() {
  const { user } = useAuth()
  const { toast } = useToast()
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [trending, setTrending] = useState<Recommendation[]>([])
  const [similarUsers, setSimilarUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const token = localStorage.getItem("token")
      const [recResponse, trendingResponse, usersResponse] = await Promise.all([
        fetch(`/api/recommendations/personal/${user?.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("/api/recommendations/trending"),
        fetch(`/api/recommendations/similar-users/${user?.id}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ])

      if (recResponse.ok) {
        const recData = await recResponse.json()
        setRecommendations(recData.recommendations)
      }

      if (trendingResponse.ok) {
        const trendingData = await trendingResponse.json()
        setTrending(trendingData.trending)
      }

      if (usersResponse.ok) {
        const usersData = await usersResponse.json()
        setSimilarUsers(usersData.users)
      }
    } catch (error) {
      console.error("Error fetching recommendations:", error)
      toast({
        title: "Error",
        description: "Failed to load recommendations",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const refreshRecommendations = () => {
    setLoading(true)
    fetchRecommendations()
  }

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="container mx-auto px-4 py-8">
            <div className="animate-pulse space-y-6">
              <div className="h-8 bg-gray-200 rounded w-1/3"></div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="h-64 bg-gray-200 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <Sparkles className="h-8 w-8 text-purple-600" />
                  Book Recommendations
                </h1>
                <p className="text-gray-600">Discover your next great read based on your preferences</p>
              </div>
              <Button onClick={refreshRecommendations} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="personal">For You</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="community">Community</TabsTrigger>
            </TabsList>

            <TabsContent value="personal" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    Personalized Recommendations
                  </CardTitle>
                  <CardDescription>Based on your reading history and preferences</CardDescription>
                </CardHeader>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((rec) => (
                  <Card key={rec._id} className="relative">
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                        {Math.round(rec.similarity * 100)}% match
                      </Badge>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg pr-20">{rec.title}</CardTitle>
                      <CardDescription>by {rec.author}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{rec.genre}</span>
                          <div className="flex items-center gap-1">
                            {"⭐".repeat(rec.rating)}
                            <span className="ml-1">({rec.rating}/5)</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-3">{rec.reviewText}</p>
                        <div className="bg-purple-50 p-3 rounded-lg">
                          <p className="text-sm text-purple-700">
                            <strong>Why recommended:</strong> {rec.reason}
                          </p>
                        </div>
                        <p className="text-xs text-gray-500">Reviewed by {rec.userId.username}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {recommendations.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <Sparkles className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No personalized recommendations yet.</p>
                    <p className="text-sm text-gray-500">
                      Write a few reviews to get personalized book recommendations!
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="trending" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-orange-600" />
                    Trending Books
                  </CardTitle>
                  <CardDescription>Most popular books this week based on reviews and ratings</CardDescription>
                </CardHeader>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {trending.map((book, index) => (
                  <Card key={book._id} className="relative">
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                        #{index + 1} Trending
                      </Badge>
                    </div>
                    <BookCard review={book} showActions={false} />
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="community" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-green-600" />
                    Similar Readers
                  </CardTitle>
                  <CardDescription>Connect with readers who have similar tastes</CardDescription>
                </CardHeader>
              </Card>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {similarUsers.map((similarUser) => (
                  <Card key={similarUser._id}>
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Users className="h-5 w-5 text-green-600" />
                        {similarUser.username}
                      </CardTitle>
                      <CardDescription>{similarUser.similarity}% similar reading taste</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Reviews:</span>
                          <span className="font-semibold">{similarUser.reviewCount}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">Avg Rating:</span>
                          <span className="font-semibold">{similarUser.avgRating.toFixed(1)} ⭐</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">Favorite Genres:</p>
                          <div className="flex flex-wrap gap-1">
                            {similarUser.favoriteGenres.slice(0, 3).map((genre: string) => (
                              <Badge key={genre} variant="outline" className="text-xs">
                                {genre}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {similarUsers.length === 0 && (
                <Card>
                  <CardContent className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">No similar readers found yet.</p>
                    <p className="text-sm text-gray-500">
                      As more users join and write reviews, we'll find readers with similar tastes!
                    </p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ProtectedRoute>
  )
}
