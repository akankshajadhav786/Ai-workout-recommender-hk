import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { DashboardHeader } from "@/components/dashboard-header"
import { AIRecommendationForm } from "@/components/ai-recommendation-form"
import { WorkoutRecommendations } from "@/components/workout-recommendations"
import { DietPlan } from "@/components/diet-plan"
import { GamificationSection } from "@/components/gamification-section"
import { ProgressSnapshot } from "@/components/progress-snapshot"
import { QuickActions } from "@/components/quick-actions"
import { UserProfileCard } from "@/components/user-profile-card"

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto px-4 py-8 space-y-8">
          <DashboardHeader />

          <UserProfileCard />

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <AIRecommendationForm />
              <WorkoutRecommendations />
              <DietPlan />
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <GamificationSection />
              <ProgressSnapshot />
              <QuickActions />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
