import Image from "next/image"

export default function CuisineSection() {
  const restaurants = [
    {
      name: "Vida Vera",
      image: "/cuisine-1.png",
    },
    {
      name: "Zama Zulu",
      image: "/cuisine-2.png",
    },
    {
      name: "Khawaja Yanni",
      image: "/cuisine-3.png",
    },
    {
      name: "Yamagata",
      image: "/cuisine-4.png",
    },
  ]

  return (
    <section className="md:py-20 py-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-center text-left 
           font-serif mb-6 text-white">Experience the Finest Cuisine</h2>
          <p className="hidden md:block text-lg font-inter text-white/80 max-w-3xl
           m-auto text-center">
            Groves Groves is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
          {restaurants.map((restaurant, index) => (
            <div key={index} className="group cursor-pointer relative bg-gradient-to-br from-[#303b13] to-[#222e00] 
            p-4 pb-10 rounded-2xl">
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden">
                <img
                  src={restaurant.image || "/placeholder.svg"}
                  alt={restaurant.name}
                  className="w-full h-full object-cover"
                />                
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="text-3xl font-serif text-white">{restaurant.name}</h3>
                <Image src="/arrow.svg" alt="arrow-right" className="mr-5 mt-10" width={25} height={25} />
              </div>
              <div className="font-inter bg-gradient-to-b from-[#b79253] to-[#d5b36e] text-center text-sm
             text-white hover:from-amber-600 hover:to-amber-800 rounded-xl md:w-[34%] w-[50%]">
                100 SR PER GUEST
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
