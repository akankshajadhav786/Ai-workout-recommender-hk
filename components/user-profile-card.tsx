"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Calendar, Users, Ruler, Weight } from "lucide-react"
import { motion } from "framer-motion"

interface UserProfile {
  name: string
  email: string
  age: string
  gender: string
  height: string
  weight: string
}

export function UserProfileCard() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    // Get user profile from localStorage (in a real app, this would come from an API)
    const storedProfile = localStorage.getItem("userProfile")
    if (storedProfile) {
      setUserProfile(JSON.parse(storedProfile))
    }
  }, [])

  if (!userProfile) {
    return null
  }

  const calculateBMI = () => {
    const heightM = Number.parseFloat(userProfile.height) / 100
    const weightKg = Number.parseFloat(userProfile.weight)
    if (heightM && weightKg) {
      return (weightKg / (heightM * heightM)).toFixed(1)
    }
    return null
  }

  const bmi = calculateBMI()

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card via-card to-card/80 backdrop-blur">
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-lg">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-foreground">{userProfile.name}</CardTitle>
              <p className="text-muted-foreground flex items-center mt-1">
                <Mail className="h-4 w-4 mr-2" />
                {userProfile.email}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">{userProfile.age}</p>
                <p className="text-xs text-muted-foreground">Years</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium capitalize">{userProfile.gender}</p>
                <p className="text-xs text-muted-foreground">Gender</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50">
              <Ruler className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">{userProfile.height} cm</p>
                <p className="text-xs text-muted-foreground">Height</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 p-3 rounded-lg bg-muted/50">
              <Weight className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-medium">{userProfile.weight} kg</p>
                <p className="text-xs text-muted-foreground">Weight</p>
              </div>
            </div>
          </div>

          {bmi && (
            <div className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
              <div>
                <p className="text-sm font-medium text-foreground">Body Mass Index</p>
                <p className="text-xs text-muted-foreground">Based on your height and weight</p>
              </div>
              <Badge variant="secondary" className="text-lg font-bold px-3 py-1">
                {bmi}
              </Badge>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
