import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function AccessTicketSection() {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-4">
                <span className="text-accent text-sm font-medium tracking-wider uppercase">ALL ACCESS</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                Get your <span className="gold-text">General Access Ticket</span>
              </h2>

              <p className="text-lg text-muted-foreground mb-8">
                Unlock unlimited access to all attractions, dining experiences, and entertainment venues. Your gateway
                to the ultimate luxury experience.
              </p>

              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 flex items-center gap-2">
                Get Access Now
                <ArrowRight size={16} />
              </Button>
            </div>

            <div className="relative">
              <img src="/luxury-resort-access-card-with-golden-accents-and-.png" alt="General Access Ticket" className="w-full rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
