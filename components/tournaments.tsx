"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Trophy } from "lucide-react"

const tournaments = [
  {
    id: 1,
    name: "AUSTIN",
    venue: "Circuit of the Americas",
    date: "MAR 15-17",
    prize: "$250K",
    image: "/images/tournament.jpg",
    status: "UPCOMING",
  },
  {
    id: 2,
    name: "MIAMI",
    venue: "Hard Rock Stadium",
    date: "APR 5-7",
    prize: "$300K",
    image: "/images/hero-player.jpg",
    status: "UPCOMING",
  },
  {
    id: 3,
    name: "VEGAS",
    venue: "T-Mobile Arena",
    date: "MAY 10-12",
    prize: "$500K",
    image: "/images/tournament.jpg",
    status: "CHAMPIONSHIP",
  },
]

export function Tournaments() {
  return (
    <section id="tournaments" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-medium text-primary mb-2">2026 CIRCUIT</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Upcoming Slams
            </h2>
          </div>
          <Button variant="outline" className="border-border text-foreground hover:bg-secondary w-fit">
            View Full Schedule
          </Button>
        </div>

        {/* Tournament Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {tournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="group relative overflow-hidden rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={tournament.image}
                  alt={tournament.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                
                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    tournament.status === "CHAMPIONSHIP" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-secondary text-secondary-foreground"
                  }`}>
                    {tournament.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{tournament.date}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-1">{tournament.name}</h3>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>{tournament.venue}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-primary" />
                    <span className="text-lg font-bold text-primary">{tournament.prize}</span>
                  </div>
                  <Button size="sm" variant="ghost" className="text-foreground hover:text-primary">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
