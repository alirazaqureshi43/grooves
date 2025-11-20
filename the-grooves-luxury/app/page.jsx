import Header from "@/components/navigation/header"
import HeroSection from "@/components/sections/hero-section"
import MallSection from "@/components/sections/mall-section"
import AccessTicketSection from "@/components/sections/access-ticket-section"
import AttractionsSection from "@/components/sections/attractions-section"
import CuisineSection from "@/components/sections/cuisine-section"
import ExperienceSection from "@/components/sections/experience-section"
import MapSection from "@/components/sections/map-section"
import Footer from "@/components/sections/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <MallSection />
        <AccessTicketSection />
        <AttractionsSection />
        <CuisineSection />
        <ExperienceSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  )
}
