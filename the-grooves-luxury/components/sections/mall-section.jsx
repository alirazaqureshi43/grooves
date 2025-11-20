import { Button } from "@/components/ui/button"
import { Play, ArrowRight } from "lucide-react"

export default function MallSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Mall Of: Endless Possibilities</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-12">
          <div className="relative aspect-video rounded-lg overflow-hidden">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hrMpfMiIiqCfZFBK7f2U9i1SxN3uIG.png"
              alt="Luxury Groves mall with golden chandelier and illuminated logo"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full w-16 h-16 p-0">
                <Play size={24} fill="black" />
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-2 uppercase tracking-wider">25 BROADCAST</p>
              <h3 className="text-2xl font-serif font-bold text-white mb-4">Get your General Access Ticket</h3>
              <p className="text-muted-foreground max-w-md">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                industry's standard dummy text of a
              </p>
            </div>
            <div className="ml-8">
              <ArrowRight size={24} className="text-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
