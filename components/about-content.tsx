"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Heart, Zap, Users, Code, Dumbbell, Target } from "lucide-react"

const teamMembers = [
  {
    name: "Dr. Sarah Chen",
    role: "AI Research Lead",
    image: "/professional-woman-scientist.png",
    bio: "PhD in Machine Learning with 8+ years in fitness AI research.",
  },
  {
    name: "Mike Rodriguez",
    role: "Fitness Expert",
    image: "/fitness-trainer-man.png",
    bio: "Certified personal trainer and nutrition specialist with 12+ years experience.",
  },
  {
    name: "Emily Johnson",
    role: "Product Designer",
    image: "/product-designer-woman.jpg",
    bio: "UX/UI designer passionate about creating intuitive fitness experiences.",
  },
  {
    name: "Alex Kim",
    role: "Full-Stack Developer",
    image: "/software-developer-asian.jpg",
    bio: "Full-stack engineer specializing in React, Node.js, and AI integrations.",
  },
]

const techStack = [
  { name: "React", icon: Code },
  { name: "Next.js", icon: Zap },
  { name: "TypeScript", icon: Brain },
  { name: "Tailwind CSS", icon: Heart },
  { name: "AI/ML", icon: Brain },
  { name: "Node.js", icon: Code },
]

export function AboutContent() {
  return (
    <div className="container mx-auto px-4 py-12 space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl lg:text-5xl font-bold text-balance">
          About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">FitAI</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
          We're on a mission to democratize fitness through artificial intelligence, making personalized health and
          wellness accessible to everyone, everywhere.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="grid lg:grid-cols-2 gap-12">
        <Card className="border-0 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To create a world where everyone has access to personalized, intelligent fitness guidance that adapts to
              their unique needs, goals, and lifestyle. We believe technology should empower, not overwhelm, your
              fitness journey.
            </p>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-accent/5 to-primary/5">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-accent/20 rounded-lg">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              To leverage cutting-edge AI technology to provide personalized workout plans, nutrition guidance, and
              motivational support that helps people achieve their fitness goals more effectively than ever before.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Why We Started */}
      <div className="text-center space-y-8">
        <h2 className="text-3xl font-bold text-balance">Why We Started FitAI</h2>
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            Traditional fitness approaches often follow a one-size-fits-all methodology, but we know that every person
            is unique. Our founders experienced firsthand the frustration of generic workout plans that didn't account
            for individual preferences, limitations, or goals.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            That's when we realized the power of AI could revolutionize fitness by creating truly personalized
            experiences. FitAI was born from the belief that everyone deserves a fitness companion that understands
            them, adapts to their progress, and celebrates their victories.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4 text-balance">Meet Our Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A diverse group of fitness experts, AI researchers, and passionate developers working together to transform
            your fitness journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 bg-card/50"
            >
              <CardContent className="p-6 text-center">
                <div className="relative mb-4">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                <Badge variant="secondary" className="mb-3">
                  {member.role}
                </Badge>
                <p className="text-sm text-muted-foreground text-pretty">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Built with Modern Technology</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We use cutting-edge technologies to ensure FitAI is fast, reliable, and provides the best user experience.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {techStack.map((tech, index) => (
            <Card key={index} className="group hover:shadow-md transition-all duration-200 border-0 bg-muted/30">
              <CardContent className="p-6 text-center">
                <tech.icon className="h-8 w-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform duration-200" />
                <p className="font-medium text-sm">{tech.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Motivational Quote */}
      <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/5 border-primary/20">
        <CardContent className="p-12 text-center">
          <Dumbbell className="h-12 w-12 mx-auto mb-6 text-primary" />
          <blockquote className="text-2xl font-bold text-primary mb-4 text-balance">
            "Fitness is not about being better than someone else. It's about being better than you used to be."
          </blockquote>
          <p className="text-muted-foreground">— The FitAI Team</p>
        </CardContent>
      </Card>

      {/* Values */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold">Community First</h3>
          <p className="text-muted-foreground text-pretty">
            We believe in building a supportive community where everyone can achieve their fitness goals together.
          </p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <Brain className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-xl font-bold">Innovation</h3>
          <p className="text-muted-foreground text-pretty">
            We continuously push the boundaries of what's possible with AI to create better fitness experiences.
          </p>
        </div>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
            <Heart className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-xl font-bold">Wellness</h3>
          <p className="text-muted-foreground text-pretty">
            Your health and well-being are at the center of everything we do. We're here to support your journey.
          </p>
        </div>
      </div>
    </div>
  )
}
