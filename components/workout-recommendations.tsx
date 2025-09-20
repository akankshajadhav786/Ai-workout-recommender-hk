"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Flame, Target } from "lucide-react"

const workoutExercises = [
  {
    name: "Push-ups",
    sets: "3 sets",
    reps: "12-15 reps",
    duration: "3 min",
    difficulty: "Intermediate",
    targetArea: "Chest, Arms",
    completed: false,
  },
  {
    name: "Squats",
    sets: "3 sets",
    reps: "15-20 reps",
    duration: "4 min",
    difficulty: "Beginner",
    targetArea: "Legs, Glutes",
    completed: false,
  },
  {
    name: "Plank",
    sets: "3 sets",
    reps: "30-45 sec",
    duration: "3 min",
    difficulty: "Intermediate",
    targetArea: "Core",
    completed: true,
  },
  {
    name: "Burpees",
    sets: "2 sets",
    reps: "8-10 reps",
    duration: "4 min",
    difficulty: "Advanced",
    targetArea: "Full Body",
    completed: false,
  },
]

export function WorkoutRecommendations() {
  const [exercises, setExercises] = useState(workoutExercises)

  const toggleComplete = (index: number) => {
    setExercises((prev) =>
      prev.map((exercise, i) => (i === index ? { ...exercise, completed: !exercise.completed } : exercise)),
    )
  }

  const completedCount = exercises.filter((ex) => ex.completed).length
  const totalDuration = exercises.reduce((acc, ex) => acc + Number.parseInt(ex.duration), 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              Today's AI Workout
            </CardTitle>
            <CardDescription>Personalized workout based on your preferences</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">
              {completedCount}/{exercises.length}
            </div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Workout Stats */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="text-center">
            <Clock className="h-4 w-4 mx-auto mb-1 text-primary" />
            <div className="text-sm font-semibold">{totalDuration} min</div>
            <div className="text-xs text-muted-foreground">Duration</div>
          </div>
          <div className="text-center">
            <Flame className="h-4 w-4 mx-auto mb-1 text-primary" />
            <div className="text-sm font-semibold">~250 cal</div>
            <div className="text-xs text-muted-foreground">Burn</div>
          </div>
          <div className="text-center">
            <Target className="h-4 w-4 mx-auto mb-1 text-primary" />
            <div className="text-sm font-semibold">Full Body</div>
            <div className="text-xs text-muted-foreground">Focus</div>
          </div>
        </div>

        {/* Exercise List */}
        <div className="space-y-3">
          {exercises.map((exercise, index) => (
            <Card
              key={index}
              className={`transition-all duration-200 ${exercise.completed ? "bg-primary/5 border-primary/20" : "hover:shadow-md"}`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className={`font-semibold ${exercise.completed ? "line-through text-muted-foreground" : ""}`}>
                        {exercise.name}
                      </h4>
                      <Badge
                        variant={
                          exercise.difficulty === "Beginner"
                            ? "secondary"
                            : exercise.difficulty === "Intermediate"
                              ? "default"
                              : "destructive"
                        }
                      >
                        {exercise.difficulty}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{exercise.sets}</span>
                      <span>{exercise.reps}</span>
                      <span>{exercise.duration}</span>
                      <span className="text-primary">{exercise.targetArea}</span>
                    </div>
                  </div>
                  <Button
                    variant={exercise.completed ? "default" : "outline"}
                    size="sm"
                    onClick={() => toggleComplete(index)}
                    className={exercise.completed ? "bg-primary text-primary-foreground" : ""}
                  >
                    {exercise.completed ? (
                      <>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Done
                      </>
                    ) : (
                      "Mark Done"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {completedCount === exercises.length && (
          <div className="text-center p-4 bg-primary/10 rounded-lg">
            <CheckCircle className="h-8 w-8 text-primary mx-auto mb-2" />
            <p className="font-semibold text-primary">Workout Complete!</p>
            <p className="text-sm text-muted-foreground">Great job! You've finished today's workout.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
