import { Button } from "@/components/ui/button"

export default function AttractionsSection() {
  const attractions = [
    {
      name: "Little Ezaro",
      image: "/white-sculptural-art-installation-in-elegant-setti.png",
    },
    {
      name: "Hawaiian Groves City",
      image: "/nighttime-tropical-scene-with-warm-lighting-and-pa.png",
    },
    {
      name: "Picnic Market",
      image: "/outdoor-market-dining-area-with-pink-flowering-tre.png",
    },
    {
      name: "Lucano",
      image: "/upscale-restaurant-interior-with-purple-ambient-li.png",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 max-w-2xl">
            Book General Access ticket and enjoy the attractions for free
          </h2>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8">
            Book General Access Ticket
          </Button>
        </div>

        <div className="relative h-[500px] md:h-[600px] max-w-6xl">
          {/* Little Ezaro - Left side */}
          <div className="absolute left-0 top-16 z-10 group cursor-pointer">
            <div className="relative w-[200px] md:w-[280px] h-[280px] md:h-[400px] rounded-2xl overflow-hidden">
              <img
                src={attractions[0].image || "/placeholder.svg"}
                alt={attractions[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            </div>
            <h3 className="text-xl font-serif font-semibold mt-4 text-white">{attractions[0].name}</h3>
          </div>

          {/* Hawaiian Groves City - Center left, overlapping */}
          <div className="absolute left-[160px] md:left-[220px] top-0 z-20 group cursor-pointer">
            <div className="relative w-[180px] md:w-[260px] h-[250px] md:h-[350px] rounded-2xl overflow-hidden">
              <img
                src={attractions[1].image || "/placeholder.svg"}
                alt={attractions[1].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            </div>
            <h3 className="text-xl font-serif font-semibold mt-4 text-white">{attractions[1].name}</h3>
          </div>

          {/* Picnic Market - Center right, overlapping */}
          <div className="absolute left-[300px] md:left-[420px] top-8 z-30 group cursor-pointer">
            <div className="relative w-[190px] md:w-[280px] h-[270px] md:h-[380px] rounded-2xl overflow-hidden">
              <img
                src={attractions[2].image || "/placeholder.svg"}
                alt={attractions[2].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            </div>
            <h3 className="text-xl font-serif font-semibold mt-4 text-white">{attractions[2].name}</h3>
          </div>

          {/* Lucano - Right side, partially visible */}
          <div className="absolute right-0 top-12 z-10 group cursor-pointer">
            <div className="relative w-[120px] md:w-[200px] h-[260px] md:h-[360px] rounded-2xl overflow-hidden">
              <img
                src={attractions[3].image || "/placeholder.svg"}
                alt={attractions[3].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
            </div>
            <h3 className="text-xl font-serif font-semibold mt-4 text-white">{attractions[3].name}</h3>
          </div>
        </div>
      </div>
    </section>
  )
}
