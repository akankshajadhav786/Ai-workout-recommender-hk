"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sparkles } from "lucide-react"

const motivationalQuotes = [
  "The only bad workout is the one that didn't happen.",
  "Your body can do it. It's your mind you need to convince.",
  "Success is what comes after you stop making excuses.",
  "The groundwork for all happiness is good health.",
  "Take care of your body. It's the only place you have to live.",
]

export function DashboardHeader() {
  const currentQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Welcome back, Alex!</h1>
        <p className="text-muted-foreground mt-2">Ready to crush your fitness goals today?</p>
      </div>

      <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/5 border-0">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-primary mb-1">Daily Motivation</h3>
              <p className="text-sm text-muted-foreground italic">"{currentQuote}"</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
