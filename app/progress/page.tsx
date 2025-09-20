import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProgressDashboard } from "@/components/progress-dashboard"

export default function ProgressPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/20">
        <ProgressDashboard />
      </main>
      <Footer />
    </div>
  )
}
