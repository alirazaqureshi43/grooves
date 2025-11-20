import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import Image from "next/image"

export default function MallSection() {
  return (
    <section className="md:py-20 py-10 mt-[140vh]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif mb-6 text-white mt-10">Mall Of: Endless Possibilities</h2>
          <p className="text-lg font-inter text-white/80 max-w-3xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and
            scrambled it to make a type specimen book.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="aspect-video rounded-lg overflow-hidden relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Image src='/play.svg' className="absolute top-1/2 left-[28px] transform -translate-x-1/2 -translate-y-1/2" alt="play" width={20} height={20} />
             <Image src='/circle.svg' alt="play" width={50} height={50}  />
     </div>
            <Image
              src="/mall.png"
              alt="Luxury Groves mall with golden chandelier and illuminated logo"
              className="w-full h-full object-cover"
              width={100}
              height={100}
            />
            <div className="flex items-center justify-center">
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-full w-16 h-16 p-0">
                <Play size={24} fill="black" />
              </Button>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl px-6 py-12
         bg-gradient-to-br from-[#303b13] to-[#222e00]">
          <div className="flex md:flex-row flex-col items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground mb-5 font-inter uppercase tracking-wider">25 SR/GUEST</p>
              <h3 className="text-4xl font-serif text-white mb-4">Get your General Access Ticket</h3>
              <p className="text-muted-foreground font-inter max-w-xl">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
                industry's standard dummy text of a
              </p>
            </div>
            <div className="md:ml-8 ml-[240px] mt-10 md:mt-0">
              <Image src="/arrow.svg" alt="arrow-right" width={25} height={25} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
