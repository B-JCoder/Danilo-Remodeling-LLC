"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg py-2" : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="relative">
           <Image
  src="/images/logo.png"
  alt="Danilo Remodeling LLC"
  width={200} // for optimization
  height={200}
  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain"
  priority
/>

          </div>
          <div className="hidden xs:block">
            <h1 className="font-serif text-base sm:text-lg md:text-xl font-bold text-white leading-tight">DANILO</h1>
            <p className="text-xs text-gray-200 -mt-1 tracking-wider">REMODELING LLC</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`${
                isScrolled ? "text-charcoal hover:text-burgundy" : "text-white hover:text-gold"
              } transition-colors duration-200 font-medium text-sm lg:text-base`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button className="bg-gold hover:bg-gold/90 text-burgundy px-3 lg:px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg font-semibold text-xs lg:text-base">
            Get Free Estimate
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          ) : (
            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200">
          <nav className="container mx-auto px-4 sm:px-6 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-charcoal hover:text-burgundy transition-colors duration-200 font-medium py-2 text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button className="w-full bg-burgundy hover:bg-burgundy/90 text-white py-3 rounded-lg mt-4 font-semibold">
              Get Free Estimate
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
