"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Flame, Trophy, Target, Award } from "lucide-react"

const achievements = [
  { name: "First Workout", icon: Trophy, earned: true, color: "text-yellow-500" },
  { name: "Week Warrior", icon: Flame, earned: true, color: "text-orange-500" },
  { name: "Consistency King", icon: Target, earned: false, color: "text-gray-400" },
  { name: "Strength Master", icon: Award, earned: false, color: "text-gray-400" },
]

export function GamificationSection() {
  const currentStreak = 7
  const monthlyGoal = 20
  const currentWorkouts = 12

  return (
    <div className="space-y-6">
      {/* Streak Tracker */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Flame className="h-5 w-5 text-orange-500" />
            Workout Streak
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-500 mb-1">{currentStreak}</div>
            <div className="text-sm text-muted-foreground">days in a row</div>
            <div className="mt-3 text-xs text-muted-foreground">Keep it up! You're on fire!</div>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Goal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Target className="h-5 w-5 text-primary" />
            Monthly Goal
          </CardTitle>
          <CardDescription>
            {currentWorkouts} of {monthlyGoal} workouts completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={(currentWorkouts / monthlyGoal) * 100} className="mb-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{Math.round((currentWorkouts / monthlyGoal) * 100)}% complete</span>
            <span>{monthlyGoal - currentWorkouts} to go</span>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Trophy className="h-5 w-5 text-yellow-500" />
            Achievements
          </CardTitle>
          <CardDescription>Unlock badges as you reach milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`flex flex-col items-center p-3 rounded-lg border transition-all duration-200 ${
                  achievement.earned ? "bg-primary/5 border-primary/20" : "bg-muted/30 border-muted"
                }`}
              >
                <achievement.icon className={`h-6 w-6 mb-2 ${achievement.color}`} />
                <span className="text-xs font-medium text-center">{achievement.name}</span>
                {achievement.earned && (
                  <Badge variant="secondary" className="mt-1 text-xs">
                    Earned
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
