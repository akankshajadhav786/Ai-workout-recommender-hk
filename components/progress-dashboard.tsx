"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Activity, Flame, Target, Calendar, Award } from "lucide-react"

const workoutHistory = [
  { date: "Jan 1", workouts: 3, calories: 750 },
  { date: "Jan 8", workouts: 4, calories: 1000 },
  { date: "Jan 15", workouts: 5, calories: 1250 },
  { date: "Jan 22", workouts: 4, calories: 1100 },
  { date: "Jan 29", workouts: 6, calories: 1500 },
  { date: "Feb 5", workouts: 5, calories: 1300 },
  { date: "Feb 12", workouts: 7, calories: 1750 },
]

const weightProgress = [
  { date: "Jan 1", weight: 75, bmi: 24.2 },
  { date: "Jan 8", weight: 74.5, bmi: 24.0 },
  { date: "Jan 15", weight: 74.2, bmi: 23.9 },
  { date: "Jan 22", weight: 73.8, bmi: 23.8 },
  { date: "Jan 29", weight: 73.5, bmi: 23.7 },
  { date: "Feb 5", weight: 73.2, bmi: 23.6 },
  { date: "Feb 12", weight: 72.8, bmi: 23.5 },
]

const monthlyStats = [
  { month: "Oct", workouts: 12, calories: 3000 },
  { month: "Nov", workouts: 16, calories: 4200 },
  { month: "Dec", workouts: 18, calories: 4800 },
  { month: "Jan", workouts: 22, calories: 5500 },
  { month: "Feb", workouts: 20, calories: 5200 },
]

export function ProgressDashboard() {
  const totalWorkouts = 88
  const totalCalories = 22700
  const currentWeight = 72.8
  const weightLost = 2.2
  const improvementPercent = 20

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-balance">Your Progress Journey</h1>
        <p className="text-muted-foreground">Track your fitness achievements and see how far you've come</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <Activity className="h-8 w-8 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-primary">{totalWorkouts}</div>
            <div className="text-sm text-muted-foreground">Total Workouts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Flame className="h-8 w-8 mx-auto mb-2 text-orange-500" />
            <div className="text-2xl font-bold text-orange-500">{totalCalories.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">Calories Burned</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <div className="text-2xl font-bold text-green-500">{currentWeight}kg</div>
            <div className="text-sm text-muted-foreground">Current Weight</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <div className="text-2xl font-bold text-blue-500">-{weightLost}kg</div>
            <div className="text-sm text-muted-foreground">Weight Lost</div>
          </CardContent>
        </Card>
      </div>

      {/* Motivational Message */}
      <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <CardContent className="p-6 text-center">
          <Award className="h-8 w-8 mx-auto mb-3 text-primary" />
          <h3 className="text-xl font-bold text-primary mb-2">Outstanding Progress!</h3>
          <p className="text-muted-foreground">
            You improved {improvementPercent}% since last week! Your consistency is paying off. Keep up the amazing
            work!
          </p>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Workout History Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              Weekly Workout History
            </CardTitle>
            <CardDescription>Your workout frequency and calories burned over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={workoutHistory}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="workouts"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Weight Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Weight & BMI Trends
            </CardTitle>
            <CardDescription>Track your body composition changes</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={weightProgress}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="hsl(var(--chart-2))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Monthly Performance
          </CardTitle>
          <CardDescription>Compare your monthly workout consistency and calorie burn</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyStats}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="workouts" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5 text-yellow-500" />
            Recent Achievements
          </CardTitle>
          <CardDescription>Celebrate your fitness milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-primary/5 rounded-lg">
              <Badge className="bg-primary text-primary-foreground">New</Badge>
              <div className="flex-1">
                <h4 className="font-semibold">7-Day Streak Master</h4>
                <p className="text-sm text-muted-foreground">Completed workouts for 7 consecutive days</p>
              </div>
              <div className="text-sm text-muted-foreground">2 days ago</div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
              <Badge variant="secondary">Earned</Badge>
              <div className="flex-1">
                <h4 className="font-semibold">Calorie Crusher</h4>
                <p className="text-sm text-muted-foreground">Burned over 1000 calories in a single week</p>
              </div>
              <div className="text-sm text-muted-foreground">1 week ago</div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
              <Badge variant="secondary">Earned</Badge>
              <div className="flex-1">
                <h4 className="font-semibold">First Month Complete</h4>
                <p className="text-sm text-muted-foreground">Successfully completed your first month of training</p>
              </div>
              <div className="text-sm text-muted-foreground">2 weeks ago</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
