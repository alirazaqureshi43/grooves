export default function CuisineSection() {
  const restaurants = [
    {
      name: "Villa Vera",
      image: "/elegant-villa-restaurant-with-outdoor-seating-and-.png",
      featured: true,
    },
    {
      name: "Zuma Zoha",
      image: "/modern-japanese-restaurant-with-sleek-design-and-b.png",
      featured: true,
    },
    {
      name: "Khawab Yanni",
      image: "/middle-eastern-restaurant-with-traditional-decor-a.png",
      featured: false,
    },
    {
      name: "Yasmina",
      image: "/mediterranean-restaurant-with-outdoor-terrace-and-.png",
      featured: false,
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience the Finest Cuisine</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Come back to nature without giving up luxury. Enjoy the most amazing and interesting luxury experience you
            have ever had. Come back to nature without giving up luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {restaurants
            .filter((r) => r.featured)
            .map((restaurant, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-white font-bold text-2xl mb-2">{restaurant.name}</h3>
                    <div className="flex items-center text-yellow-400">
                      <span className="mr-2">→</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {restaurants
            .filter((r) => !r.featured)
            .map((restaurant, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={restaurant.image || "/placeholder.svg"}
                    alt={restaurant.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-white font-bold text-xl mb-2">{restaurant.name}</h3>
                    <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-medium">
                      COMING SOON
                    </span>
                    <div className="flex items-center text-yellow-400 mt-2">
                      <span className="mr-2">→</span>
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
