"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">DINK</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#tournaments" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Tournaments
            </Link>
            <Link href="#players" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Players
            </Link>
            <Link href="#community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Community
            </Link>
            <Link href="#gear" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Gear
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-foreground">
              Log In
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Join Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <nav className="flex flex-col px-4 py-4 gap-4">
            <Link href="#tournaments" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Tournaments
            </Link>
            <Link href="#players" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Players
            </Link>
            <Link href="#community" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Community
            </Link>
            <Link href="#gear" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors py-2">
              Gear
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Button variant="ghost" className="w-full justify-center text-foreground">
                Log In
              </Button>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Join Now
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
