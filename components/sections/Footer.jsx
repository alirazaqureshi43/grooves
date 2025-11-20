import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white">
      <div className="container mx-auto px-4 py-16">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-8 mb-16">
        <div className="md:hidden block ">
                <Image src="/logo.png" alt="Groves Logo" width={200} height={200} />
              </div>
              
          {/* Left Side - Tagline */}
          <div className="flex items-center">
            <h2 className="text-4xl md:text-5xl font-serif text-[#F5F5DC] leading-tight">
              Join us for an  <br />  unforgettable experience
            </h2>
          </div>
          
          {/* Right Side - App Download */}
          <div className="flex flex-col items-start justify-center font-inter">
            <p className="text-sm mb-4 uppercase tracking-[0.1em] font-inter">
              Download the Groves App
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-black px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <span className="text-[10px] font-medium text-left">Download on the <br /> <span className="mt-2 text-sm md:text-lg">Apple Store</span></span>
              </button>
              <button className="bg-white text-black px-4 py-1 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors">
                <Image src="/google.png" alt="google_play" width={30} height={30} />
                <span className="text-[10px] font-medium text-left">GET IT ON <br /> <span className="mt-2 text-sm md:text-lg">Google Play</span></span>
              </button>
            </div>
          </div>
        </div>

        {/* Middle Section - Information Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 font-inter">
          {/* Location */}
          <div>
            <h4 className=" text-lg mb-4 uppercase tracking-wide">Location</h4>
            <div className="space-y-2 text-sm">
              <p>Al-Hizam Park</p>
              <p>Al-Semairi, Yanbu Al Bahr 46455</p>
              <p>Riyadh Saudi Arabia</p>
            </div>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className=" text-lg mb-4 uppercase tracking-wide">Working Hours</h4>
            <div className="space-y-2 text-sm">
              <p>Sun until Thurs: 4:00PM</p>
              <p>Fri & Sat: 2:30PM</p>
              <div className="mt-4">
                <p>Gates Close at:</p>
                <p>Sat until Wed: 12:00AM</p>
                <p>Thu & Fri: 12:30AM</p>
              </div>
            </div>
          </div>

          {/* Guest Service */}
          <div className="font-inter">
            <h4 className=" text-lg mb-4 uppercase tracking-wide">Guest Service Call</h4>
            <div className="space-y-2 text-sm">
              <p>cc@thegroves-sa.com</p>
              <p>920001672</p>
              <p>+966556631309</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="md:border-t md:border-[#4A5D4A] md:pt-8 font-inter">
          <div className="flex flex-col lg:flex-row justify-between md:items-center items-start">
          <div className="flex md:space-x-4 space-x-8 md:hidden mb-10">
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/tiktok.svg" alt="tiktok" 
                width={30} height={30} />
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/insta.svg" alt="insta" width={30} height={30} />
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/x.svg" alt="x" width={30} height={30} />
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                 <Image src="/sc.svg" alt="sc" width={30} height={30} />
                </a>
              </div>
            {/* Left Side - Logo and Links */}
            <div className="flex flex-col items-center lg:items-start gap-8 mb-6 lg:mb-0">
              {/* Logo */}
              <div className="md:block hidden ">
                <Image src="/logo.png" alt="Groves Logo" width={200} height={200} />
              </div>
              
              {/* Text Links */}
              <div className="flex flex-col lg:flex-row md:items-center items-start gap-4 text-sm">
                <span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Terms & Conditions</span>
                <span className="hover:text-[#D4AF37] cursor-pointer transition-colors">Privacy Policy</span>
                <span>©2023 The Groves for Entertainment</span>
              </div>
            </div>

            {/* Right Side - Social Media and Payment Icons */}
            <div className="flex flex-col items-center lg:items-end gap-4">
              {/* Social Media Icons */}
              <div className="space-x-8 md:flex hidden">
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                  </svg>
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                <Image src="/insta.svg" alt="insta" width={25} height={25} />
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="text-[#F5F5DC] hover:text-[#D4AF37] transition-colors">
                 <Image src="/sc.svg" alt="sc" width={25} height={25} />
                </a>
              </div>
              
              {/* Payment Icons */}
              <div className="flex space-x-3">
                <Image src="/visa.svg" alt="Visa" height={30} width={30} />
                <Image src="/master.png" alt="master" height={30} width={30} />
                <Image src="/payment.png" alt="payment" height={30} width={30} />
               
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
