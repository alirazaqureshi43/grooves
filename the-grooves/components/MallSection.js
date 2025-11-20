export default function MallSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Mall Of Endless Possibilities</h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Come back to nature without giving up luxury. Enjoy the most amazing and interesting luxury experience you
            have ever had. Come back to nature without giving up luxury. Enjoy the most amazing and interesting luxury
            experience you have ever had.
          </p>
        </div>

        {/* Video Section */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-yellow-400 to-orange-500 p-1">
          <div className="relative bg-black rounded-xl overflow-hidden">
            <div
              className="aspect-video bg-cover bg-center relative"
              style={{
                backgroundImage: `url('/luxury-mall-interior-with-golden-lighting.png')`,
              }}
            >
              <div className="absolute inset-0 bg-black/30"></div>

              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                  <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1"></div>
                </button>
              </div>

              {/* GROVES Logo Overlay */}
              <div className="absolute bottom-8 left-8">
                <div className="text-3xl font-bold text-yellow-400 tracking-wider">GROVES</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
