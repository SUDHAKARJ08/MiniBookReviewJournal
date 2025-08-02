"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, Calendar, BookOpen, Trophy, Edit, Save, X } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface ReadingGoal {
  _id?: string
  userId: string
  year: number
  targetBooks: number
  currentBooks: number
  targetGenres: string[]
  completedGenres: string[]
  createdAt?: string
  updatedAt?: string
}

interface ReadingGoalsProps {
  userId: string
}

export function ReadingGoals({ userId }: ReadingGoalsProps) {
  const { toast } = useToast()
  const [goal, setGoal] = useState<ReadingGoal | null>(null)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    targetBooks: 12,
    targetGenres: [] as string[],
  })

  const currentYear = new Date().getFullYear()
  const genres = ["Fiction", "Non-Fiction", "Mystery", "Romance", "Science Fiction", "Fantasy", "Biography", "History"]

  useEffect(() => {
    if (userId) {
      fetchReadingGoal()
    }
  }, [userId])

  const fetchReadingGoal = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch(`/api/reading-goals/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setGoal(data.goal)
        if (data.goal) {
          setFormData({
            targetBooks: data.goal.targetBooks,
            targetGenres: data.goal.targetGenres,
          })
        }
      }
    } catch (error) {
      console.error("Error fetching reading goal:", error)
    } finally {
      setLoading(false)
    }
  }

  const saveReadingGoal = async () => {
    try {
      const token = localStorage.getItem("token")
      const response = await fetch("/api/reading-goals", {
        method: goal ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          year: currentYear,
          goalId: goal?._id,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setGoal(data.goal)
        setEditing(false)
        toast({
          title: "Success",
          description: "Reading goal updated successfully!",
        })
      } else {
        toast({
          title: "Error",
          description: "Failed to save reading goal",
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

  const toggleGenre = (genre: string) => {
    setFormData((prev) => ({
      ...prev,
      targetGenres: prev.targetGenres.includes(genre)
        ? prev.targetGenres.filter((g) => g !== genre)
        : [...prev.targetGenres, genre],
    }))
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  const progressPercentage = goal ? Math.min((goal.currentBooks / goal.targetBooks) * 100, 100) : 0
  const genreProgress = goal ? (goal.completedGenres.length / Math.max(goal.targetGenres.length, 1)) * 100 : 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-blue-600" />
              {currentYear} Reading Goals
            </CardTitle>
            <CardDescription>Track your reading progress this year</CardDescription>
          </div>
          {goal && !editing ? (
            <Button variant="outline" onClick={() => setEditing(true)}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          ) : editing ? (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setEditing(false)}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={saveReadingGoal}>
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          ) : null}
        </div>
      </CardHeader>
      <CardContent>
        {!goal && !editing ? (
          <div className="text-center py-8">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Set your reading goals for {currentYear}</p>
            <Button onClick={() => setEditing(true)}>
              <Target className="h-4 w-4 mr-2" />
              Set Reading Goals
            </Button>
          </div>
        ) : editing ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="targetBooks">Books to Read in {currentYear}</Label>
              <Input
                id="targetBooks"
                type="number"
                min="1"
                max="365"
                value={formData.targetBooks}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, targetBooks: Number.parseInt(e.target.value) || 0 }))
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Target Genres</Label>
              <p className="text-sm text-gray-600 mb-3">Select genres you want to explore this year</p>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <Badge
                    key={genre}
                    variant={formData.targetGenres.includes(genre) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleGenre(genre)}
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Books Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-600" />
                  <span className="font-medium">Books Progress</span>
                </div>
                <span className="text-sm text-gray-600">
                  {goal.currentBooks} / {goal.targetBooks} books
                </span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
              <p className="text-sm text-gray-600">
                {progressPercentage >= 100 ? (
                  <span className="text-green-600 font-medium">🎉 Goal achieved! Great job!</span>
                ) : (
                  `${Math.round(progressPercentage)}% complete - ${goal.targetBooks - goal.currentBooks} books to go`
                )}
              </p>
            </div>

            {/* Genre Progress */}
            {goal.targetGenres.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-yellow-600" />
                    <span className="font-medium">Genre Challenge</span>
                  </div>
                  <span className="text-sm text-gray-600">
                    {goal.completedGenres.length} / {goal.targetGenres.length} genres
                  </span>
                </div>
                <Progress value={genreProgress} className="h-2" />
                <div className="flex flex-wrap gap-2">
                  {goal.targetGenres.map((genre) => (
                    <Badge
                      key={genre}
                      variant={goal.completedGenres.includes(genre) ? "default" : "outline"}
                      className={goal.completedGenres.includes(genre) ? "bg-green-100 text-green-800" : ""}
                    >
                      {genre}
                      {goal.completedGenres.includes(genre) && " ✓"}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Monthly Pace */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <span className="font-medium text-blue-900">Reading Pace</span>
              </div>
              <p className="text-sm text-blue-700">
                {goal.currentBooks > 0 ? (
                  <>
                    You're reading at a pace of{" "}
                    <strong>
                      {((goal.currentBooks / (new Date().getMonth() + 1)) * 12).toFixed(1)} books per year
                    </strong>
                    {(goal.currentBooks / (new Date().getMonth() + 1)) * 12 >= goal.targetBooks ? (
                      <span className="text-green-700"> - You're on track! 🎯</span>
                    ) : (
                      <span className="text-orange-700"> - Consider reading more to reach your goal 📚</span>
                    )}
                  </>
                ) : (
                  "Start reading to track your pace!"
                )}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
