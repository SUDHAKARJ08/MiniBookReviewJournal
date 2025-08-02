import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, Star, Shield, BarChart3, Target } from "lucide-react"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <BookOpen className="h-16 w-16 text-blue-600 mr-4" />
            <h1 className="text-5xl font-bold text-gray-900">Book Review Journal</h1>
          </div>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Share your thoughts, discover new books, get AI-powered recommendations, and track your reading goals with
            our comprehensive book review platform
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/register">Get Started Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/login">Sign In</Link>
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <BookOpen className="h-8 w-8 text-blue-600 mb-2" />
              <CardTitle>Write & Share Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Share detailed reviews with ratings, genre tags, and personal insights. Help others discover their next
                great read.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Star className="h-8 w-8 text-yellow-600 mb-2" />
              <CardTitle>AI Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Get personalized book recommendations based on your reading history, preferences, and similar readers.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-green-600 mb-2" />
              <CardTitle>Reading Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track your reading habits with detailed analytics, genre breakdowns, and reading pace insights.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Target className="h-8 w-8 text-purple-600 mb-2" />
              <CardTitle>Reading Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Set annual reading targets, track progress, and challenge yourself with genre exploration goals.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Users className="h-8 w-8 text-indigo-600 mb-2" />
              <CardTitle>Community</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Connect with fellow readers, discover trending books, and find users with similar reading tastes.
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <Shield className="h-8 w-8 text-red-600 mb-2" />
              <CardTitle>Quality Moderation</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                All reviews are moderated to ensure quality content and maintain a helpful community environment.
              </CardDescription>
            </CardContent>
          </Card>
        </div>

        <div className="text-center bg-white rounded-lg p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to start your reading journey?</h2>
          <p className="text-gray-600 mb-8 text-lg">Join thousands of book lovers sharing their favorite reads</p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Link href="/register">Create Free Account</Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/admin/login">Admin Access</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
