"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { TrendingUp, Activity } from "lucide-react"

const weeklyData = [
  { day: "Mon", workouts: 1, calories: 250 },
  { day: "Tue", workouts: 1, calories: 300 },
  { day: "Wed", workouts: 0, calories: 0 },
  { day: "Thu", workouts: 1, calories: 280 },
  { day: "Fri", workouts: 1, calories: 320 },
  { day: "Sat", workouts: 1, calories: 400 },
  { day: "Sun", workouts: 1, calories: 350 },
]

export function ProgressSnapshot() {
  const totalWorkouts = weeklyData.reduce((sum, day) => sum + day.workouts, 0)
  const totalCalories = weeklyData.reduce((sum, day) => sum + day.calories, 0)

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="h-5 w-5 text-primary" />
          Progress Snapshot
        </CardTitle>
        <CardDescription>Your weekly performance overview</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-primary/5 rounded-lg">
            <Activity className="h-4 w-4 mx-auto mb-1 text-primary" />
            <div className="text-lg font-bold text-primary">{totalWorkouts}</div>
            <div className="text-xs text-muted-foreground">Workouts</div>
          </div>
          <div className="text-center p-3 bg-accent/5 rounded-lg">
            <div className="text-lg font-bold text-accent">{totalCalories}</div>
            <div className="text-xs text-muted-foreground">Calories</div>
          </div>
        </div>

        {/* Chart */}
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
              <YAxis hide />
              <Bar dataKey="workouts" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="text-center text-sm text-muted-foreground">You improved 20% since last week!</div>
      </CardContent>
    </Card>
  )
}
