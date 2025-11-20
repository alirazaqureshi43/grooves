import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import MallSection from "@/components/MallSection"
import TicketSection from "@/components/TicketSection"
import AttractionsSection from "@/components/AttractionsSection"
import CuisineSection from "@/components/CuisineSection"
import ExperienceSection from "@/components/ExperienceSection"
import MapSection from "@/components/MapSection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <MallSection />
      <TicketSection />
      <AttractionsSection />
      <CuisineSection />
      <ExperienceSection />
      <MapSection />
      <Footer />
    </div>
  )
}
