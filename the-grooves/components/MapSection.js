import { Button } from "@/components/ui/button"

export default function MapSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src="/detailed-resort-map-with-attractions-and-pathways-.png" alt="GROVES Map" className="w-full h-auto rounded-2xl" />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Find your place</h2>

            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Our interactive map will allow you to find the best route to your favorite attractions and restaurants.
            </p>

            <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-6 py-3 rounded-full font-medium">
              Explore the map
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
