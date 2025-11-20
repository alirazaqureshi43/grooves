import { Button } from "@/components/ui/button"

export default function ExperienceSection() {
  const experiences = [
    {
      title: "Restaurants",
      image: "/fine-dining-restaurant-with-elegant-table-setting.png",
    },
    {
      title: "Events",
      image: "/luxury-event-space-with-people-celebrating.png",
    },
    {
      title: "Experiences",
      image: "/unique-luxury-experience-with-entertainment.png",
    },
  ]

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Curate your
              <br />
              experience
              <br />
              as you like
            </h2>

            <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-6 py-3 rounded-full font-medium">
              Book now
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {experiences.map((experience, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.title}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <h3 className="text-white font-bold text-xl">{experience.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
