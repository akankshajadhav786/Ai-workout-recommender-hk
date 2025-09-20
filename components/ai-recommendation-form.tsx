"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Bot, Sparkles } from "lucide-react"

export function AIRecommendationForm() {
  const [formData, setFormData] = useState({
    fitnessGoal: "",
    workoutPreference: "",
    timePerDay: [30],
    dietPreference: "",
    fitnessLevel: "",
    targetAreas: [] as string[],
  })
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      // This would trigger the workout and diet recommendations to update
    }, 2000)
  }

  const handleTargetAreaChange = (area: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      targetAreas: checked ? [...prev.targetAreas, area] : prev.targetAreas.filter((a) => a !== area),
    }))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          <CardTitle>AI Recommendation Engine</CardTitle>
        </div>
        <CardDescription>
          Tell us about your preferences and we'll create a personalized plan just for you
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Fitness Goal</Label>
            <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, fitnessGoal: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select your primary goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight-loss">Weight Loss</SelectItem>
                <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                <SelectItem value="endurance">Build Endurance</SelectItem>
                <SelectItem value="strength">Increase Strength</SelectItem>
                <SelectItem value="flexibility">Improve Flexibility</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Workout Preference</Label>
            <Select onValueChange={(value) => setFormData((prev) => ({ ...prev, workoutPreference: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Choose workout type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cardio">Cardio Focus</SelectItem>
                <SelectItem value="strength">Strength Training</SelectItem>
                <SelectItem value="hiit">HIIT Workouts</SelectItem>
                <SelectItem value="yoga">Yoga & Flexibility</SelectItem>
                <SelectItem value="mixed">Mixed Training</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Time Available Per Day: {formData.timePerDay[0]} minutes</Label>
          <Slider
            value={formData.timePerDay}
            onValueChange={(value) => setFormData((prev) => ({ ...prev, timePerDay: value }))}
            max={120}
            min={15}
            step={15}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>15 min</span>
            <span>60 min</span>
            <span>120 min</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label>Fitness Level</Label>
          <RadioGroup
            onValueChange={(value) => setFormData((prev) => ({ ...prev, fitnessLevel: value }))}
            className="flex flex-wrap gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="beginner" id="beginner" />
              <Label htmlFor="beginner">Beginner</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="intermediate" id="intermediate" />
              <Label htmlFor="intermediate">Intermediate</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="advanced" id="advanced" />
              <Label htmlFor="advanced">Advanced</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-3">
          <Label>Target Areas (Select all that apply)</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {["Arms", "Chest", "Back", "Core", "Legs", "Glutes"].map((area) => (
              <div key={area} className="flex items-center space-x-2">
                <Checkbox id={area} onCheckedChange={(checked) => handleTargetAreaChange(area, checked as boolean)} />
                <Label htmlFor={area} className="text-sm">
                  {area}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Button onClick={handleGenerate} className="w-full group py-6 text-lg font-semibold" disabled={isGenerating}>
          {isGenerating ? (
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
              Generating Your Plan...
            </div>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Generate My Plan
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
