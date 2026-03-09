import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Tournaments } from "@/components/tournaments"
import { Players } from "@/components/players"
import { Features } from "@/components/features"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Tournaments />
      <Players />
      <Features />
      <CTASection />
      <Footer />
    </main>
  )
}
