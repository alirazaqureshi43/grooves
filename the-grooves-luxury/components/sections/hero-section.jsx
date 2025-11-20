import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EB1GiAPdDmCZCdrFZXAwSf0wKMIwFc.png"
          alt="Luxury outdoor dining area with palm trees and elegant lighting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-lg">
          <div className="mb-4">
            <span className="text-white text-sm font-light tracking-wider uppercase">KHAWAJA YANNI</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-serif font-normal mb-6 leading-tight text-white">
            The new
            <br />
            era of luxury
          </h1>

          <p className="text-lg text-white/90 mb-8 max-w-md font-light leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
          </p>

          <Button
            size="lg"
            className="bg-accent hover:bg-accent/90 text-black font-medium px-8 py-3 rounded-full flex items-center gap-2"
          >
            Book reservation now
            <ArrowRight size={16} />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        <div className="w-2 h-2 bg-white rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
      </div>
    </section>
  )
}
