import { Button } from "@/components/ui/button"

export default function AttractionsSection() {
  const attractions = [
    {
      name: "Little Keva",
      image: "/luxury-restaurant-warm-lighting.png",
    },
    {
      name: "Hawaiian Groves Cafe",
      image: "/tropical-cafe-with-palm-trees-and-modern-design.png",
    },
    {
      name: "Picnic Market",
      image: "/outdoor-market-with-colorful-stalls-and-food-vendo.png",
    },
    {
      name: "Lacave",
      image: "/cave-like-restaurant-with-dramatic-lighting.png",
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Book General Access ticket and
            <br />
            enjoy the attractions for free
          </h2>

          <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-6 py-3 rounded-full font-medium">
            Book General Access
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {attractions.map((attraction, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden mb-4">
                <img
                  src={attraction.image || "/placeholder.svg"}
                  alt={attraction.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-white font-semibold text-lg">{attraction.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
