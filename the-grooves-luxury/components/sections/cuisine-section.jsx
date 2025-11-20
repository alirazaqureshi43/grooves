import { ArrowRight } from "lucide-react"

export default function CuisineSection() {
  const restaurants = [
    {
      name: "Villa Vera",
      image: "/villa-vera-restaurant.png",
      tag: "LIVE MUSIC EVENTS",
    },
    {
      name: "Zuma Zulu",
      image: "/zuma-zulu-restaurant.png",
      tag: "LIVE MUSIC EVENTS",
    },
    {
      name: "Khawaja Yanni",
      image: "/khawaja-yanni-restaurant.png",
      tag: null,
    },
    {
      name: "Yasmina",
      image: "/yasmina-restaurant.png",
      tag: "LIVE MUSIC EVENTS",
    },
  ]

  return (
    <section className="py-20 bg-luxury-dark">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Experience the Finest Cuisine</h2>
          <p className="text-lg text-white/70 max-w-2xl">
            Groves Groves is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 max-w-5xl">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="group cursor-pointer relative">
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden">
                <img
                  src={restaurant.image || "/placeholder.svg"}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />
                {restaurant.tag && (
                  <div className="absolute bottom-16 left-6">
                    <span className="bg-luxury-gold text-black text-xs font-semibold px-4 py-2 rounded-full">
                      {restaurant.tag}
                    </span>
                  </div>
                )}
                <div className="absolute bottom-6 right-6">
                  <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20">
                    <ArrowRight size={18} className="text-white" />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="text-2xl font-serif font-bold text-white">{restaurant.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
