import { Button } from "@/components/ui/button"

export default function MapSection() {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img src="/detailed-resort-map-showing-various-attractions--r.png" alt="Resort Map" className="w-full rounded-lg" />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                <span className="gold-text">Find your place</span>
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Our interactive map will guide you to every corner of luxury. From fine dining to entertainment venues,
                discover everything Groves has to offer.
              </p>

              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                Explore Interactive Map
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
