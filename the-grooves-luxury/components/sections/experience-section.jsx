import { Button } from "@/components/ui/button"

export default function ExperienceSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                Curate your
                <br />
                experience
                <br />
                as you like
              </h2>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8">
                Book now
              </Button>
            </div>

            <div className="relative h-96">
              <div className="absolute top-0 left-0 w-64 h-48 rounded-lg overflow-hidden z-30">
                <img
                  src="/people-dining-at-upscale-restaurant.png"
                  alt="Restaurants"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-serif font-bold text-white">Restaurants</h3>
                </div>
              </div>

              <div className="absolute top-12 right-0 w-64 h-48 rounded-lg overflow-hidden z-20">
                <img
                  src="/entertainment-show-performance.png"
                  alt="Experiences"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-serif font-bold text-white">Experiences</h3>
                </div>
              </div>

              <div className="absolute bottom-0 right-12 w-64 h-48 rounded-lg overflow-hidden z-10">
                <img src="/nighttime-event-performance.png" alt="Events" className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-4">
                  <h3 className="text-xl font-serif font-bold text-white">Events</h3>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="/groves-resort-map-illustration.png"
                alt="Groves Resort Map"
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div>
              <p className="text-sm font-medium text-accent mb-4 tracking-wider uppercase">EXPLORING THE GROVES</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 leading-tight">Find your place</h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Our interactive map will allow you to explore the full
                <br />
                Groves experience and plan your perfect visit.
              </p>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8">
                Download the map
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
