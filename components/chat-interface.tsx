"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send, Bot, User, Dumbbell, Apple, Clock } from "lucide-react"

interface Message {
  id: number
  text: string
  isUser: boolean
  timestamp: Date
}

const suggestedQuestions = [
  "Suggest a 15-min workout",
  "Give me a protein-rich meal",
  "How to improve my form?",
  "Best exercises for abs",
]

const aiResponses: Record<string, string> = {
  "suggest a 15-min workout":
    "Here's a quick 15-minute HIIT workout: 1) Jumping jacks (2 min), 2) Push-ups (2 min), 3) Squats (2 min), 4) Plank (1 min), 5) Burpees (2 min), 6) Mountain climbers (2 min), 7) Rest and stretch (4 min). This will boost your metabolism and work multiple muscle groups!",
  "give me a protein-rich meal":
    "Try this high-protein meal: Grilled chicken breast (30g protein) with quinoa (8g protein) and steamed broccoli. Add a side of Greek yogurt (15g protein) with berries. Total: ~53g protein, perfect for muscle recovery and growth!",
  "how to improve my form":
    "Great question! Focus on these key principles: 1) Start with lighter weights to master the movement, 2) Engage your core throughout exercises, 3) Control the tempo - slow and controlled movements, 4) Full range of motion, 5) Breathe properly - exhale on exertion. Consider working with a trainer initially!",
  "best exercises for abs":
    "Here are the most effective ab exercises: 1) Plank variations (builds core stability), 2) Dead bugs (targets deep core), 3) Russian twists (obliques), 4) Bicycle crunches (full core), 5) Hanging leg raises (lower abs). Aim for 3 sets of 12-15 reps, 3x per week!",
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your AI fitness assistant. I can help you with workouts, nutrition, form tips, and answer any fitness-related questions. What would you like to know?",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim()
    if (!messageText) return

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const lowerText = messageText.toLowerCase()
      let response =
        "I understand you're asking about fitness! While I'd love to help with that specific question, I can assist you with workout routines, nutrition advice, form tips, and general fitness guidance. Try asking about specific exercises, meal suggestions, or workout plans!"

      // Check for matching responses
      for (const [key, value] of Object.entries(aiResponses)) {
        if (lowerText.includes(key.toLowerCase())) {
          response = value
          break
        }
      }

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: response,
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2 text-balance">AI Fitness Assistant</h1>
        <p className="text-muted-foreground">Get instant answers to your fitness and nutrition questions</p>
      </div>

      {/* Floating fitness icons */}
      <div className="fixed top-20 right-8 opacity-10 pointer-events-none">
        <div className="animate-bounce">
          <Dumbbell className="h-8 w-8 text-primary mb-4" />
        </div>
        <div className="animate-bounce" style={{ animationDelay: "0.5s" }}>
          <Apple className="h-8 w-8 text-accent mb-4" />
        </div>
        <div className="animate-bounce" style={{ animationDelay: "1s" }}>
          <Clock className="h-8 w-8 text-primary" />
        </div>
      </div>

      <Card className="h-[600px] flex flex-col">
        {/* Messages */}
        <CardContent className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start gap-3 max-w-[80%] ${message.isUser ? "flex-row-reverse" : ""}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    message.isUser ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`p-3 rounded-lg ${message.isUser ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    />
                    <div
                      className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </CardContent>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="p-4 border-t">
            <p className="text-sm text-muted-foreground mb-3">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSend(question)}
                  className="text-xs"
                >
                  {question}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about fitness, nutrition, or workouts..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button onClick={() => handleSend()} disabled={!inputValue.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
