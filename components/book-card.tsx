"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Star } from "lucide-react"

interface Review {
  _id: string
  title: string
  author: string
  genre: string
  rating: number
  reviewText: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
  userId?: {
    username: string
    email: string
  }
}

interface BookCardProps {
  review: Review
  showActions?: boolean
  onDelete?: () => void
  isAdmin?: boolean
}

export function BookCard({ review, showActions = false, onDelete, isAdmin = false }: BookCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-4 w-4 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg">{review.title}</CardTitle>
            <CardDescription>by {review.author}</CardDescription>
          </div>
          {showActions && <Badge className={getStatusColor(review.status)}>{review.status}</Badge>}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>{review.genre}</span>
            <div className="flex items-center gap-1">
              {renderStars(review.rating)}
              <span className="ml-1">({review.rating}/5)</span>
            </div>
          </div>

          {isAdmin && review.userId && <p className="text-sm text-gray-600">Reviewed by: {review.userId.username}</p>}

          <p className="text-sm text-gray-700 line-clamp-3">{review.reviewText}</p>

          <p className="text-xs text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</p>

          {showActions && onDelete && (
            <div className="flex justify-end">
              <Button
                size="sm"
                variant="outline"
                onClick={onDelete}
                className="text-red-600 hover:text-red-700 bg-transparent"
              >
                <Trash2 className="h-4 w-4 mr-1" />
                Delete
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
