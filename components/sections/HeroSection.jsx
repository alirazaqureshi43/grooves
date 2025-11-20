import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative flex items-center top-[-500px]">    
      

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:pl-20 md:pt-30 w-full h-full ">
        <div className="max-w-lg ">
          <div className="mb-4">
            <span className="text-white text-[16px] tracking-wider uppercase font-inter">KHAWAJA YANNI</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-serif font-normal mb-6 text-white">
            The new
            <br />
            era of luxury
          </h1>

          <p className="text-lg font-inter text-white/90 mb-8 max-w-md leading-relaxed">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-b font-inter from-[#b79253] to-[#d5b36e] cursor-pointer
             text-white hover:from-amber-600 hover:to-amber-800 rounded-xl px-8
              py-6 font-medium shadow-sm w-[300px] flex items-center justify-center gap-2"
          >
            <p className="text-lg ml-5">Book reservation now</p>
            <Image src="/arrow.svg"  className="ml-10" alt="arrow-right" width={25} height={25} />
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2">
        <div className="w-2 h-2 bg-white rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
      </div>
    </section>
  )
}
