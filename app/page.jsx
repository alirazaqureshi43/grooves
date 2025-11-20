"use client"
import Header from "@/components/navigation/Header"
import HeroSection from "@/components/sections/HeroSection"
import MallSection from "@/components/sections/MallSection"
import AttractionsSection from "@/components/sections/AttractionsSection"
import CuisineSection from "@/components/sections/CuisineSection"
import ExperienceSection from "@/components/sections/ExperienceSection"
import Footer from "@/components/sections/Footer"
import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [api, setApi] = useState()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!api) return

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className="min-h-screen bg-background">
      <div>
      <div className="absolute inset-0">

      <Header />
        <Carousel setApi={setApi} className="w-full h-full mt-[150px]">
          <CarouselContent>
            <CarouselItem>
              <Image
                src="/hero-mob.png"
                className="w-full h-full object-cover md:hidden"
                width={100}
                height={100}
                alt="Hero mobile"
              />
              <Image
                src="/hero.png"
                className="hidden md:block w-full h-full object-cover"
                width={100}
                height={100}
                alt="Hero desktop"
              />
            </CarouselItem>
            <CarouselItem>
              <Image
                src="/hero-mob.png"
                className="w-full h-full object-cover md:hidden"
                width={100}
                height={100}
                alt="Hero mobile"
              />
              <Image
                src="/hero.png"
                className="hidden md:block w-full h-full object-cover"
                width={100}
                height={100}
                alt="Hero desktop"
              />
            </CarouselItem>
            <CarouselItem>
              <Image
                src="/hero-mob.png"
                className="w-full h-full object-cover md:hidden"
                width={100}
                height={100}
                alt="Hero mobile"
              />
              <Image
                src="/hero.png"
                className="hidden md:block w-full h-full object-cover"
                width={100}
                height={100}
                alt="Hero desktop"
              />
            </CarouselItem>
            <CarouselItem>
              <Image
                src="/hero-mob.png"
                className="w-full h-full object-cover md:hidden"
                width={100}
                height={100}
                alt="Hero mobile"
              />
              <Image
                src="/hero.png"
                className="hidden md:block w-full h-full object-cover"
                width={100}
                height={100}
                alt="Hero desktop"
              />
            </CarouselItem>
 
          </CarouselContent>
          
          {/* Dot indicators */}
          <div className="absolute md:bottom-[-20vh] md:left-[56%]
           bottom-[-10vh] right-0 transform -translate-x-1/2 flex space-x-2 z-10">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                onClick={() => api?.scrollTo(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  current === index + 1 
                    ? "bg-white scale-110" 
                    : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </Carousel>
        <div className="absolute inset-0 z-0 bg-black/50 md:w-[45%]
         w-full h-[144vh] md:h-[150vh] py-20">

        </div>
        <HeroSection />
      </div>
      </div>
      <main className="bg-gradient-to-br from-[#283606] to-[#0F1500]">
        
        <MallSection />
        <AttractionsSection />
        <CuisineSection />
        <ExperienceSection />
        <Footer />
      </main>
     
    </div>
  )
}
