'use client'

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"

export default function AttractionsSection() {
  const attractions = [
    {
      name: "Little Krazy",
      image: "attraction-1.png",
    },
    {
      name: "Hawanim Groves City",
      image: "attraction-2.png",
    },
    {
      name: "Picnic Market",
      image: "attraction-3.png",
    },
    {
      name: "Lucawo",
      image: "attraction-4.png",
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
      <div className="container md:max-w-7xl mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-[2.8rem] leading-[1.1] font-serif mb-8 max-w-2xl">
            Book General Access ticket and enjoy the attractions for free
          </h2>
          <Button size="lg" className="font-inter bg-gradient-to-b from-[#b79253] to-[#d5b36e] cursor-pointer
             text-white hover:from-amber-600 hover:to-amber-800 rounded-xl px-8
              py-6 font-medium shadow-sm w-[300px] flex items-center justify-center gap-2">
           <p className="text-md ml-5">Book General Access Ticket</p>
            <Image src="/arrow.svg" alt="arrow-right" className="ml-10" width={25} height={25} />
          </Button>
        </div>

        {/* Scrollable attractions container */}
        <div className="relative">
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
                  index === 0 ? 'w-[200px] md:w-[400px] h-[280px] md:h-[400px]' :
                  index === 1 ? 'w-[200px] md:w-[200px] h-[270px] md:h-[250px]' :
                  index === 2 ? 'w-[200px] md:w-[400px] h-[270px] md:h-[380px]' :
                  'w-[200px] md:w-[200px] h-[270px] md:h-[250px]'
                }`}>
                  <img
                    src={attraction.image || "/placeholder.svg"}
                    alt={attraction.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                </div>
                <p className="text-2xl md:text-3xl font-serif mt-4 w-[150px] mx-auto
                text-center text-white">
                  {attraction.name}
                </p>
              </div>
            ))}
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
