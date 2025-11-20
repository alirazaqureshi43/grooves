import { Button } from "@/components/ui/button"

export default function Header() {
  return (
    <header className="relative z-50 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-2xl font-bold text-yellow-400 tracking-wider">GROVES</div>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            HOW TO GET
          </a>
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            LIVE YOUR VISIT
          </a>
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            EXPLORE
          </a>
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            TOP THINGS TO DO
          </a>
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            OUR STORY
          </a>
          <a href="#" className="text-white hover:text-yellow-400 transition-colors">
            CONTACT US
          </a>
        </nav>

        {/* Right side buttons */}
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            className="bg-yellow-400 text-black border-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded-full font-medium"
          >
            Book now
          </Button>
          <div className="flex items-center space-x-2 text-sm">
            <span className="text-white">EN</span>
            <span className="text-pink-400">العربية</span>
          </div>
        </div>
      </div>
    </header>
  )
}
