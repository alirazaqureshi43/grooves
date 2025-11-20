import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/urn_aaid_sc_US_7b7af5bb-2e82-4a92-9b63-95c3a0fc9152-xVFaluq7SOVW5abv3i4BwX5dmzFbea.png')`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-4">
          <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase">COMING SOON</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          The new
          <br />
          era of luxury
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Come back to nature without giving up luxury. Enjoy the most amazing and interesting luxury experience you
          have ever had.
        </p>

        <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-8 py-3 rounded-full font-medium text-lg">
          Book General Access
        </Button>
      </div>

      {/* Bottom indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
        <div className="w-2 h-2 bg-white/30 rounded-full"></div>
      </div>
    </section>
  )
}
