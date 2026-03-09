"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const players = [
  {
    id: 1,
    name: "Marcus Chen",
    ranking: "#1",
    category: "MEN'S SINGLES",
    country: "USA",
    image: "/images/player-1.jpg",
    wins: 42,
    titles: 8,
  },
  {
    id: 2,
    name: "Sofia Rodriguez",
    ranking: "#1",
    category: "WOMEN'S SINGLES",
    country: "USA",
    image: "/images/player-2.jpg",
    wins: 38,
    titles: 6,
  },
  {
    id: 3,
    name: "Jake Thompson",
    ranking: "#2",
    category: "MEN'S SINGLES",
    country: "CAN",
    image: "/images/player-3.jpg",
    wins: 35,
    titles: 5,
  },
]

export function Players() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextPlayer = () => {
    setActiveIndex((prev) => (prev + 1) % players.length)
  }

  const prevPlayer = () => {
    setActiveIndex((prev) => (prev - 1 + players.length) % players.length)
  }

  return (
    <section id="players" className="py-24 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-medium text-primary mb-2">WORLD RANKINGS</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Meet The Pros
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Button 
              variant="outline" 
              size="icon" 
              className="border-border text-foreground hover:bg-secondary rounded-full"
              onClick={prevPlayer}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="border-border text-foreground hover:bg-secondary rounded-full"
              onClick={nextPlayer}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-secondary hidden md:flex">
              View Full Roster
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Player Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {players.map((player, index) => (
            <div
              key={player.id}
              className={`group relative overflow-hidden rounded-xl bg-card border transition-all duration-300 cursor-pointer ${
                index === activeIndex 
                  ? "border-primary scale-[1.02]" 
                  : "border-border hover:border-primary/50"
              }`}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={player.image}
                  alt={player.name}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                    {player.category}
                  </span>
                </div>

                {/* Ranking */}
                <div className="absolute top-4 right-4">
                  <span className="text-4xl font-bold text-foreground/20">{player.ranking}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm text-muted-foreground">{player.country}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-4">{player.name}</h3>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-2xl font-bold text-primary">{player.wins}</p>
                    <p className="text-sm text-muted-foreground">Match Wins</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">{player.titles}</p>
                    <p className="text-sm text-muted-foreground">Tour Titles</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
