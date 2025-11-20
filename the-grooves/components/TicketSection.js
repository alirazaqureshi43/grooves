import { Button } from "@/components/ui/button"

export default function TicketSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10">
            <div className="mb-4">
              <span className="text-yellow-400 text-sm font-medium tracking-wider uppercase">GA TICKET</span>
            </div>

            <h3 className="text-3xl md:text-4xl font-bold mb-4">Get your General Access Ticket</h3>

            <p className="text-gray-300 mb-6 max-w-2xl">
              Come back to nature without giving up luxury. Enjoy the most amazing and interesting luxury experience you
              have ever had.
            </p>

            <Button className="bg-yellow-400 text-black hover:bg-yellow-500 px-6 py-3 rounded-full font-medium">
              Book General Access →
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
