"use client"

import { Zap, Users, Award, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Live Scoring",
    description: "Real-time match updates and live streaming for every tournament on the circuit.",
  },
  {
    icon: Users,
    title: "Find Players",
    description: "Connect with players at your skill level. Schedule matches and track your progress.",
  },
  {
    icon: Award,
    title: "Earn Rankings",
    description: "Compete in sanctioned events and climb the official DINK world rankings.",
  },
  {
    icon: BarChart3,
    title: "Track Stats",
    description: "Comprehensive analytics on your game. Identify strengths and areas to improve.",
  },
]

export function Features() {
  return (
    <section id="community" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary mb-2">THE PLATFORM</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Everything You Need to Compete
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From casual rallies to championship finals, DINK provides the tools and community 
            to help you play your best game.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Large Feature Banner */}
        <div className="mt-16 p-8 md:p-12 rounded-2xl bg-primary/5 border border-primary/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="currentColor" strokeWidth="0.5" className="text-primary" />
            </svg>
          </div>
          
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-medium text-primary mb-4">COMING SOON</p>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              AI-Powered Coaching
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Upload your match footage and receive personalized coaching insights powered by 
              advanced computer vision. Analyze your technique, footwork, and strategy.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-muted-foreground">Beta launching Q2 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
