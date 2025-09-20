"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { MessageCircle, BarChart3, Users, Phone, LogOut } from "lucide-react"

const quickActions = [
  {
    label: "Chatbot",
    href: "/chatbot",
    icon: MessageCircle,
    description: "Ask AI questions",
  },
  {
    label: "Progress",
    href: "/progress",
    icon: BarChart3,
    description: "View detailed stats",
  },
  {
    label: "About Us",
    href: "/about",
    icon: Users,
    description: "Learn more",
  },
  {
    label: "Contact",
    href: "/contact",
    icon: Phone,
    description: "Get support",
  },
]

export function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Quick Actions</CardTitle>
        <CardDescription>Navigate to key features</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {quickActions.map((action, index) => (
          <Link key={index} href={action.href}>
            <Button variant="ghost" className="w-full justify-start h-auto p-3">
              <action.icon className="h-4 w-4 mr-3 text-primary" />
              <div className="text-left">
                <div className="font-medium">{action.label}</div>
                <div className="text-xs text-muted-foreground">{action.description}</div>
              </div>
            </Button>
          </Link>
        ))}

        <div className="pt-2 border-t">
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
