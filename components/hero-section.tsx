import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-br from-burgundy via-burgundy/95 to-burgundy/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        <div
          className="absolute inset-0 shadow-inner"
          style={{
            boxShadow: "inset 0 0 200px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Transform Your Home with <span className="text-gold">Timeless Craftsmanship</span>
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
            From modern upgrades to complete remodels, Danilo Remodeling LLC delivers precision, passion, and lasting
            beauty in every project.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-burgundy hover:bg-burgundy/90 text-white px-8 py-4 text-lg rounded-lg transition-all duration-300 hover:shadow-xl hover:scale-105 group"
            >
              Get a Free Estimate
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-burgundy px-8 py-4 text-lg rounded-lg transition-all duration-300 hover:shadow-xl group bg-transparent"
            >
              <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
              View Our Work
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
  <a
    href="https://wa.me/1234567890" // Replace with your number
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-full w-16 h-16 md:w-20 md:h-20 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="currentColor"
      className="w-8 h-8 md:w-10 md:h-10"
    >
      <path d="M16.004 2.002c-7.727 0-14 6.273-14 14 0 2.465.646 4.87 1.87 6.988l-1.996 7.27 7.441-1.945a13.92 13.92 0 006.685 1.691h.001c7.727 0 14-6.273 14-14s-6.273-14-14.001-14zm0 25.455c-2.187 0-4.33-.57-6.201-1.646l-.444-.26-4.414 1.153 1.18-4.294-.287-.466A11.93 11.93 0 014.069 16c0-6.603 5.375-11.978 11.978-11.978 3.202 0 6.212 1.248 8.472 3.51a11.92 11.92 0 013.506 8.468c-.001 6.603-5.376 11.978-11.978 11.978zm6.536-8.982c-.356-.178-2.108-1.04-2.433-1.159-.325-.12-.562-.178-.8.179-.237.356-.913 1.158-1.118 1.396-.204.237-.418.267-.774.089-.356-.178-1.505-.555-2.868-1.768-1.061-.946-1.777-2.113-1.981-2.47-.204-.356-.022-.55.156-.728.16-.16.356-.415.534-.623.178-.207.237-.356.356-.593.12-.237.06-.445-.03-.623-.09-.178-.8-1.928-1.096-2.639-.29-.694-.585-.6-.8-.611-.204-.009-.439-.012-.674-.012-.237 0-.623.089-.949.445-.325.356-1.238 1.208-1.238 2.947 0 1.739 1.265 3.416 1.44 3.653.178.237 2.49 3.789 6.036 5.306.843.364 1.5.58 2.015.741.845.27 1.613.232 2.218.14.676-.1 2.084-.852 2.378-1.676.294-.824.294-1.532.205-1.676-.088-.146-.325-.237-.682-.415z" />
    </svg>
  </a>
</div>

    </section>
  )
}
