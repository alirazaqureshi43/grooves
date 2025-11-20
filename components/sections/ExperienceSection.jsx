'use client'

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useRef, useState } from "react"

export default function ExperienceSection() {

  const attractions = [
    {
      name: "Restaurants",
      image: "/exp-1.png",
    },
    {
      name: "Experiences",
      image: "/exp-2.png",
    },
    {
      name: "Events",
      image: "/exp-3.png",
    },
  ]

  const scrollContainerRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const handleMouseDown = (e) => {
    setIsDragging(true)
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft)
    setScrollLeft(scrollContainerRef.current.scrollLeft)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - scrollContainerRef.current.offsetLeft
    const walk = (x - startX) * 2
    scrollContainerRef.current.scrollLeft = scrollLeft - walk
  }

  return ( 
    <section className="md:py-20 py-10 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto overflow-x-hidden">
          {/* Title and Button Section */}
          <div className="mb-16 relative">
            <h2 className="text-5xl font-serif mb-8">
              Curate your
              <br />
              experience
              <br />
              as you like
            </h2>
            <Button size="lg" className="font-inter bg-gradient-to-b from-[#b79253] to-[#d5b36e] cursor-pointer
           text-white hover:from-amber-600 hover:to-amber-800 rounded-xl px-8
            py-6 md:w-[200px] w-[320px]">
              <p className="text-lg ml-5">Book Tickets</p>
            <Image src="/arrow.svg" alt="arrow-right" className="ml-4" width={25} height={25} />
            </Button>
          </div>

          {/* Scrollable attractions container - Full width */}
          <div className="md:absolute mb-16 right-10 top-12">
            <div 
              ref={scrollContainerRef}
              className={`flex gap-6 md:gap-10 overflow-x-auto scrollbar-hide pb-6 md:pb-8 px-4 md:px-0 ${
                isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
              }`}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
            >
              {attractions.map((attraction, index) => (
                <div key={index} className="flex-shrink-0 group cursor-pointer">
                  <div className={`relative rounded-2xl overflow-hidden ${
                    index === 0 ? 'w-[180px] md:w-[200px] h-[270px] md:h-[250px]' :
                    index === 1 ? 'w-[350px] md:w-[400px] h-[270px] md:h-[380px]' :
                    'w-[180px] md:w-[200px] h-[270px] md:h-[250px]'
                  }`}>
                    <img
                      src={attraction.image || "/placeholder.svg"}
                      alt={attraction.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  </div>
                  <p className="text-2xl md:text-3xl font-serif mt-4 text-center text-white">
                    {attraction.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex md:flex-row flex-col-reverse gap-16 items-center md:mt-[200px]">
            <div className="relative">
              <img
                src="/map.png"
                alt="Groves Resort Map"
                className="w-full h-auto rounded-lg"
              />
            </div>

            <div>
              <p className="text-sm font-medium mb-4 tracking-[0.1em] font-inter uppercase">EXPERIENCE THE GROVES</p>
              <h2 className="text-5xl font-serif mb-6 leading-tight">Find your place</h2>
              <p className="text-lg text-white/80 mb-8 leading-relaxed font-inter">
                Our interactive map will show you the way to the
               shops and restaurants that you want to see.
              </p>
              <Button size="lg" className=" font-inter bg-gradient-to-b from-[#b79253] to-[#d5b36e]
             text-white hover:from-amber-600 hover:to-amber-800 rounded-xl cursor-pointer px-2 py-6">
               <p  className="text-lg ml-5">Open the Map</p>
                <Image src="/arrow.svg" alt="arrow-right" className="ml-10" width={25} height={25} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
