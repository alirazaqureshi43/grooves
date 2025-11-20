"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown,  X } from "lucide-react"
import Image from "next/image"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const navItems = ["DINE WITH US", "PLAN YOUR VISIT", "EVENTS", "VIEW GROVES MAP", "OUR STORY", "CONTACT US"]

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  return (
    <header className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${
      isScrolled ? 'bg-black/65 backdrop-blur-sm shadow-lg pb-2' : 'bg-transparent'
    }`}>
      <div className="container md:max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-22 md:mb-5 py-4 ">
          {/* Logo */}
          <div className="flex items-center">
            <Image src="/logo.png" alt="Groves Logo" width={250} height={250} />
          </div>

          {/* Right side: Social icons, Login, Language */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Social Icons */}
            <div className="flex items-center space-x-6">
              {/* TikTok */}
              <a href="#" className="text-white hover:text-yellow-400 transition-colors ">
              <Image src="/tiktok.svg" alt="tiktok" width={20} height={20} />
              </a>

              {/* Instagram */}
              <a href="#" className="text-white hover:text-yellow-400 transition-colors ">
              <Image src="/insta.svg" alt="insta" width={20} height={20} />
              </a>

              {/* X (Twitter) */}
              <a href="#" className="text-white hover:text-yellow-400 transition-colors ">
              <Image src="/x.svg" alt="x" width={20} height={20} />
              </a>

              {/* Snapchat */}
              <a href="#" className="text-white hover:text-yellow-400 transition-colors ">
               <Image src="/sc.svg" alt="sc" width={20} height={20} />
              </a>
            </div>

            {/* Login Button */}
            <Button className="font-inter bg-gradient-to-b from-[#b79253] to-[#d5b36e] cursor-pointer
             text-white hover:from-amber-600 hover:to-amber-800 rounded-[16px] px-12 py-6 font-medium shadow-sm">
              Log in
            </Button>

            <ChevronDown className="text-white"/>

            {/* Language Selector */}
            <div className="flex items-center space-x-2 text-white">
            <Image src="/flag.png" alt="flag" width={30} height={30} />
              <span className="text-sm font-medium font-inter">English</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-yellow-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Image src="/menu.svg" alt="menu" width={24} height={24} />}
          </button>
        </div>
        <div className="border-b border-[#ffffff63] hidden lg:block absolute top-[110px] left-0 w-full">

        </div>
        <div className="hidden lg:block">
          <nav className="flex items-center justify-between py-4 font-inter">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[16px] font-medium text-white hover:text-yellow-400 transition-colors tracking-[0.15em] font-inter"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>


        <div className="border-b border-[#ffffff63] hidden lg:block absolute top-[160px] left-0 w-full">

        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-[#1a2e1a] z-50 ">
            <div className="flex flex-col h-full bg-gradient-to-br from-[#283606]
             to-[#0F1500] relative z-[1000]">
              {/* Header with Logo and Close Button */}
              <div className="flex items-center justify-between p-6 border-b border-[#b792536b]">
                <div className="flex items-center">
                  <Image src="/logo.png" alt="The GROVES" width={200} height={200} />
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-[#b79253] hover:text-[#d5b36e] transition-colors"
                >
                  <X size={40} />
                </button>
              </div>

              {/* Navigation Items */}
              <nav className="flex-1 px-6 py-8 ">
                <div className="flex flex-col space-y-0">
                  {navItems.map((item, index) => (
                    <div key={item}>
                      <a
                        href="#"
                        className="block py-4 text-white hover:text-[#d5b36e] 
                        transition-colors text-[16px]"
                      >
                        {item}
                      </a>
                      {index < navItems.length - 1 && (
                        <div className="border-t border-[#b792536b]"></div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Language Selector */}
                <div className="mt-8 pt-6 ">
                  <div className="flex items-center space-x-2 text-white">
                    <ChevronDown size={16} />
                    <Image src="/flag.png" alt="UK Flag" width={20} height={15} />
                    <span className="text-sm font-medium font-inter">English</span>
                  </div>
                </div>

                {/* Login Button */}
                <div className="mt-6">
                  <Button className="bg-gradient-to-b from-[#b79253] to-[#d5b36e]
                   text-white hover:from-[#a67f42] hover:to-[#c4a05d] font-inter
                    rounded-[16px] py-7 font-medium text-[16px] px-12">
                    Log in
                  </Button>
                </div>
              </nav>

              {/* Social Media Icons */}
              <div className="px-6 py-6">
                <div className="flex items-center space-x-6">
                  {/* TikTok */}
                  <a href="#" className="text-[#ffffff7c] hover:text-[#d5b36e] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a href="#" className="text-[#ffffff7c] hover:text-[#d5b36e] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* X (Twitter) */}
                  <a href="#" className="text-[#ffffff7c] hover:text-[#d5b36e] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>

                  {/* Snapchat */}
                  <a href="#" className="text-[#ffffff7c] hover:text-[#d5b36e] transition-colors">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378 0 0-.599 2.282-.744 2.840-.282 1.084-1.064 2.456-1.549 3.235C9.584 23.815 10.77 24.001 12.017 24.001c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
