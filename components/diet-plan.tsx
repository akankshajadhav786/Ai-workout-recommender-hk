"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, ChevronUp, Utensils } from "lucide-react"

const mealPlan = [
  {
    meal: "Breakfast",
    time: "7:00 AM",
    name: "Protein Oatmeal Bowl",
    calories: 350,
    protein: "25g",
    carbs: "45g",
    fat: "8g",
    ingredients: ["Oats", "Greek yogurt", "Berries", "Almonds", "Honey"],
    description: "A nutritious start to your day with complex carbs and protein.",
  },
  {
    meal: "Lunch",
    time: "12:30 PM",
    name: "Grilled Chicken Salad",
    calories: 420,
    protein: "35g",
    carbs: "20g",
    fat: "18g",
    ingredients: ["Chicken breast", "Mixed greens", "Avocado", "Cherry tomatoes", "Olive oil"],
    description: "Light yet filling meal packed with lean protein and healthy fats.",
  },
  {
    meal: "Snack",
    time: "3:30 PM",
    name: "Apple with Almond Butter",
    calories: 180,
    protein: "6g",
    carbs: "20g",
    fat: "10g",
    ingredients: ["Apple", "Almond butter"],
    description: "Perfect pre-workout snack for sustained energy.",
  },
  {
    meal: "Dinner",
    time: "7:00 PM",
    name: "Salmon with Quinoa",
    calories: 480,
    protein: "32g",
    carbs: "35g",
    fat: "22g",
    ingredients: ["Salmon fillet", "Quinoa", "Broccoli", "Sweet potato", "Lemon"],
    description: "Omega-3 rich dinner to support recovery and muscle growth.",
  },
]

export function DietPlan() {
  const [expandedMeal, setExpandedMeal] = useState<number | null>(null)

  const totalCalories = mealPlan.reduce((sum, meal) => sum + meal.calories, 0)
  const totalProtein = mealPlan.reduce((sum, meal) => sum + Number.parseInt(meal.protein), 0)

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="h-5 w-5 text-primary" />
              Today's AI Diet Plan
            </CardTitle>
            <CardDescription>Personalized nutrition plan to support your fitness goals</CardDescription>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{totalCalories}</div>
            <div className="text-xs text-muted-foreground">Total Calories</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Nutrition Summary */}
        <div className="grid grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">{totalProtein}g</div>
            <div className="text-xs text-muted-foreground">Protein</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary">120g</div>
            <div className="text-xs text-muted-foreground">Carbs</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-primary">58g</div>
            <div className="text-xs text-muted-foreground">Fat</div>
          </div>
        </div>

        {/* Meal Cards */}
        <div className="space-y-3">
          {mealPlan.map((meal, index) => (
            <Card key={index} className="hover:shadow-md transition-all duration-200">
              <CardContent className="p-4">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => setExpandedMeal(expandedMeal === index ? null : index)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <Badge variant="outline">{meal.meal}</Badge>
                      <span className="text-sm text-muted-foreground">{meal.time}</span>
                    </div>
                    <h4 className="font-semibold">{meal.name}</h4>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                      <span className="text-primary font-medium">{meal.calories} cal</span>
                      <span>P: {meal.protein}</span>
                      <span>C: {meal.carbs}</span>
                      <span>F: {meal.fat}</span>
                    </div>
                  </div>
                  {expandedMeal === index ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>

                {expandedMeal === index && (
                  <div className="mt-4 pt-4 border-t space-y-3">
                    <p className="text-sm text-muted-foreground">{meal.description}</p>
                    <div>
                      <h5 className="font-medium mb-2">Ingredients:</h5>
                      <div className="flex flex-wrap gap-2">
                        {meal.ingredients.map((ingredient, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {ingredient}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
